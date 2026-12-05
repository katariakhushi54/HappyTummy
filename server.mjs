import http from 'node:http';
import fs from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CmsContentSchema } from './lib/cms-defaults.mjs';
import {
    getSanityConfig,
    loadCmsContent,
    saveCmsContent,
    uploadImageAsset
} from './lib/sanity-client.mjs';
import {
    SESSION_COOKIE_NAME,
    SESSION_TTL_MS,
    LoginRateLimiter,
    verifyPassword,
    signSessionToken,
    verifySessionToken,
    parseCookies,
    detectSafeImageType,
    generateSafeUploadFilename,
    resolvePathInsideRoot,
    isSameOriginRequest,
    sleep
} from './lib/security.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, 'new-design');
const ADMIN_DIR = path.join(ROOT_DIR, 'admin-ui');
const CMS_DATA_FILE = path.join(ROOT_DIR, 'cms-data', 'site-content.json');
const UPLOADS_DIR = path.join(ROOT_DIR, 'cms-uploads');

function loadEnvFile(filePath) {
    if (!existsSync(filePath)) return;
    const raw = readFileSync(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            try {
                val = JSON.parse(val);
            } catch {
                val = val.slice(1, -1);
            }
        }
        if (!process.env[key]) {
            process.env[key] = val;
        }
    }
}

loadEnvFile(path.join(ROOT_DIR, '.env'));
loadEnvFile(path.join(ROOT_DIR, '.env.local'));

const PORT = Number(process.env.PORT || 8080);
const MAX_JSON_BYTES = 512 * 1024;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const rateLimiter = new LoginRateLimiter({
    maxAttempts: 5,
    windowMs: 15 * 60 * 1000,
    lockoutMs: 15 * 60 * 1000
});

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2'
};

function getClientIp(req) {
    const fwd = req.headers['x-forwarded-for'];
    if (typeof fwd === 'string' && fwd.trim()) {
        return fwd.split(',')[0].trim();
    }
    return req.socket.remoteAddress || '127.0.0.1';
}

function getSecurityHeaders(isAdminRoute = false) {
    const headers = {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
    };
    if (isAdminRoute) {
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, private';
        headers['X-Robots-Tag'] = 'noindex, nofollow';
        headers['Content-Security-Policy'] = [
            "default-src 'self'",
            "script-src 'self'",
            "style-src 'self' https://fonts.googleapis.com",
            "font-src 'self' https://fonts.gstatic.com",
            "img-src 'self' https://cdn.sanity.io blob:",
            "connect-src 'self'",
            "frame-ancestors 'none'",
            "base-uri 'self'",
            "form-action 'self'"
        ].join('; ');
    }
    return headers;
}

function sendJson(res, statusCode, data, extraHeaders = {}, isAdmin = false) {
    const body = JSON.stringify(data);
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
        ...getSecurityHeaders(isAdmin),
        ...extraHeaders
    });
    res.end(body);
}

async function readBodyBuffer(req, maxBytes) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let total = 0;
        let done = false;

        req.on('data', (chunk) => {
            if (done) return;
            total += chunk.length;
            if (total > maxBytes) {
                done = true;
                const err = new Error('Payload too large');
                err.statusCode = 413;
                reject(err);
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });

        req.on('end', () => {
            if (done) return;
            done = true;
            resolve(Buffer.concat(chunks));
        });

        req.on('error', (err) => {
            if (done) return;
            done = true;
            reject(err);
        });
    });
}

async function readJsonBody(req) {
    const buf = await readBodyBuffer(req, MAX_JSON_BYTES);
    try {
        return JSON.parse(buf.toString('utf8'));
    } catch {
        const err = new Error('Invalid JSON payload');
        err.statusCode = 400;
        throw err;
    }
}

function getAuthenticatedSession(req) {
    const sessionSecret = process.env.SESSION_SECRET || '';
    if (!sessionSecret || sessionSecret.length < 32) return null;
    const cookies = parseCookies(req.headers.cookie || '');
    return verifySessionToken(cookies[SESSION_COOKIE_NAME], sessionSecret);
}

function requireAdminAuth(req, res) {
    if (!isSameOriginRequest(req)) {
        sendJson(res, 403, { error: 'Origin verification failed' }, {}, true);
        return null;
    }
    if (req.headers['x-requested-with'] !== 'HappyTummyAdmin') {
        sendJson(res, 403, { error: 'Missing required CSRF verification header' }, {}, true);
        return null;
    }
    const session = getAuthenticatedSession(req);
    if (!session) {
        sendJson(res, 401, { error: 'Authentication required' }, {}, true);
        return null;
    }
    return session;
}

function buildCookieHeader(token, maxAgeSec, req) {
    const isHttps = req.headers['x-forwarded-proto'] === 'https' || Boolean(req.socket.encrypted);
    const parts = [
        `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Strict',
        `Max-Age=${maxAgeSec}`
    ];
    if (isHttps) {
        parts.push('Secure');
    }
    return parts.join('; ');
}

async function serveFile(res, absPath, isAdminAsset = false) {
    try {
        const stat = await fs.stat(absPath);
        if (!stat.isFile()) {
            res.writeHead(404, getSecurityHeaders(isAdminAsset));
            res.end('Not found');
            return;
        }
        const ext = path.extname(absPath).toLowerCase();
        const mime = MIME_TYPES[ext] || 'application/octet-stream';
        const data = await fs.readFile(absPath);
        const headers = {
            'Content-Type': mime,
            'Content-Length': data.length,
            ...getSecurityHeaders(isAdminAsset)
        };
        if (absPath.startsWith(UPLOADS_DIR)) {
            headers['Content-Security-Policy'] = "default-src 'none'";
            headers['Cache-Control'] = 'public, max-age=31536000, immutable';
        }
        res.writeHead(200, headers);
        res.end(data);
    } catch {
        res.writeHead(404, getSecurityHeaders(isAdminAsset));
        res.end('Not found');
    }
}

const server = http.createServer(async (req, res) => {
    try {
        const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
        const pathname = decodeURIComponent(url.pathname);
        const method = (req.method || 'GET').toUpperCase();

        // 1. Public Read-Only CMS Content Endpoint
        if (pathname === '/api/cms' && method === 'GET') {
            const { content, source } = await loadCmsContent(CMS_DATA_FILE);
            sendJson(res, 200, { content, source }, { 'Cache-Control': 'no-cache' }, false);
            return;
        }

        // 2. Admin Auth Session Check
        if (pathname === '/api/admin/session' && method === 'GET') {
            const session = getAuthenticatedSession(req);
            const sanityCfg = getSanityConfig();
            sendJson(
                res,
                200,
                {
                    authenticated: Boolean(session),
                    passwordConfigured: Boolean(process.env.ADMIN_PASSWORD_HASH),
                    sanity: {
                        configured: sanityCfg.configured,
                        projectId: sanityCfg.projectId,
                        dataset: sanityCfg.dataset
                    }
                },
                {},
                true
            );
            return;
        }

        // 3. Admin Login Endpoint (scrypt + timingSafeEqual + rate limiter + constant minimum delay)
        if (pathname === '/api/admin/login' && method === 'POST') {
            if (!isSameOriginRequest(req) || req.headers['x-requested-with'] !== 'HappyTummyAdmin') {
                sendJson(res, 403, { error: 'Forbidden request origin' }, {}, true);
                return;
            }

            const ip = getClientIp(req);
            const rateStatus = rateLimiter.check(ip);
            if (!rateStatus.allowed) {
                sendJson(
                    res,
                    429,
                    { error: `Too many login attempts. Retry in ${rateStatus.retryAfterSec}s.` },
                    { 'Retry-After': String(rateStatus.retryAfterSec) },
                    true
                );
                return;
            }

            const storedHash = process.env.ADMIN_PASSWORD_HASH || '';
            const sessionSecret = process.env.SESSION_SECRET || '';
            if (!storedHash || !sessionSecret || sessionSecret.length < 32) {
                sendJson(
                    res,
                    503,
                    { error: 'Admin password not initialized. Run `npm run cms:password` on the server first.' },
                    {},
                    true
                );
                return;
            }

            const startedAt = Date.now();
            const body = await readJsonBody(req);
            const password = typeof body?.password === 'string' ? body.password : '';
            const ok = verifyPassword(password, storedHash);

            // Equalize response latency cleanly to >= 280ms to mitigate timing analysis
            const elapsed = Date.now() - startedAt;
            if (elapsed < 280) {
                await sleep(280 - elapsed);
            }

            if (!ok) {
                const after = rateLimiter.recordFailure(ip);
                sendJson(
                    res,
                    401,
                    {
                        error: after.allowed
                            ? `Invalid password. ${after.remaining} attempt(s) remaining.`
                            : `Too many failed attempts. Locked for ${after.retryAfterSec}s.`
                    },
                    {},
                    true
                );
                return;
            }

            rateLimiter.reset(ip);
            const token = signSessionToken(sessionSecret, 'owner');
            sendJson(
                res,
                200,
                { ok: true },
                { 'Set-Cookie': buildCookieHeader(token, Math.floor(SESSION_TTL_MS / 1000), req) },
                true
            );
            return;
        }

        // 4. Admin Logout Endpoint
        if (pathname === '/api/admin/logout' && method === 'POST') {
            if (!isSameOriginRequest(req) || req.headers['x-requested-with'] !== 'HappyTummyAdmin') {
                sendJson(res, 403, { error: 'Forbidden' }, {}, true);
                return;
            }
            sendJson(
                res,
                200,
                { ok: true },
                { 'Set-Cookie': buildCookieHeader('', 0, req) },
                true
            );
            return;
        }

        // 5. Protected Admin Content Read / Save
        if (pathname === '/api/admin/content' && method === 'GET') {
            if (!requireAdminAuth(req, res)) return;
            const { content, source } = await loadCmsContent(CMS_DATA_FILE);
            const sanityCfg = getSanityConfig();
            sendJson(
                res,
                200,
                {
                    content,
                    source,
                    sanity: {
                        configured: sanityCfg.configured,
                        projectId: sanityCfg.projectId,
                        dataset: sanityCfg.dataset
                    }
                },
                {},
                true
            );
            return;
        }

        if (pathname === '/api/admin/content' && method === 'PUT') {
            if (!requireAdminAuth(req, res)) return;
            const body = await readJsonBody(req);
            const { content, syncedToSanity } = await saveCmsContent(CMS_DATA_FILE, body);
            sendJson(res, 200, { ok: true, content, syncedToSanity }, {}, true);
            return;
        }

        // 6. Protected Admin Image Upload (PNG / JPEG / WebP verified by magic bytes)
        if (pathname === '/api/admin/upload-image' && method === 'POST') {
            if (!requireAdminAuth(req, res)) return;
            const buf = await readBodyBuffer(req, MAX_UPLOAD_BYTES);
            const detected = detectSafeImageType(buf);
            if (!detected) {
                sendJson(res, 400, { error: 'Unsupported file. Upload a valid PNG, JPG, or WebP image (<= 5 MB).' }, {}, true);
                return;
            }
            const safeFilename = generateSafeUploadFilename(detected.ext);
            const uploaded = await uploadImageAsset({
                buffer: buf,
                mimeType: detected.mime,
                filename: safeFilename,
                uploadsDir: UPLOADS_DIR
            });
            sendJson(res, 200, { ok: true, url: uploaded.url, storage: uploaded.storage }, {}, true);
            return;
        }

        // 7. Admin Portal Routes (/admin or /new-design/admin)
        if (
            pathname === '/admin' ||
            pathname === '/admin/' ||
            pathname === '/new-design/admin' ||
            pathname === '/new-design/admin/'
        ) {
            await serveFile(res, path.join(ADMIN_DIR, 'index.html'), true);
            return;
        }

        if (pathname.startsWith('/admin-assets/') && method === 'GET') {
            const target = resolvePathInsideRoot(ADMIN_DIR, pathname.slice('/admin-assets/'.length));
            if (!target) {
                res.writeHead(403, getSecurityHeaders(true));
                res.end('Forbidden');
                return;
            }
            await serveFile(res, target, true);
            return;
        }

        // 8. Uploaded Dish Images (/cms-uploads/*)
        if (pathname.startsWith('/cms-uploads/') && method === 'GET') {
            const target = resolvePathInsideRoot(UPLOADS_DIR, pathname.slice('/cms-uploads/'.length));
            if (!target) {
                res.writeHead(403, getSecurityHeaders(false));
                res.end('Forbidden');
                return;
            }
            await serveFile(res, target, false);
            return;
        }

        // 9. Public Site Routing (/ redirects cleanly to /new-design/)
        if (pathname === '/') {
            res.writeHead(302, { Location: '/new-design/', ...getSecurityHeaders(false) });
            res.end();
            return;
        }

        if (pathname === '/new-design') {
            res.writeHead(301, { Location: '/new-design/', ...getSecurityHeaders(false) });
            res.end();
            return;
        }

        if (pathname.startsWith('/new-design/') && method === 'GET') {
            let rel = pathname.slice('/new-design/'.length);
            if (!rel || rel.endsWith('/')) rel += 'index.html';
            const target = resolvePathInsideRoot(PUBLIC_DIR, rel);
            if (!target) {
                res.writeHead(403, getSecurityHeaders(false));
                res.end('Forbidden');
                return;
            }
            await serveFile(res, target, false);
            return;
        }

        // Also map direct root-relative requests like /menu.html or /policies.html cleanly to public dir
        if (method === 'GET') {
            const directTarget = resolvePathInsideRoot(PUBLIC_DIR, pathname);
            if (directTarget && existsSync(directTarget)) {
                await serveFile(res, directTarget, false);
                return;
            }
        }

        res.writeHead(404, getSecurityHeaders(false));
        res.end('Not found');
    } catch (err) {
        const status = err?.statusCode || (err?.name === 'ZodError' ? 400 : 500);
        const msg = err?.name === 'ZodError'
            ? `Validation error: ${err.issues?.[0]?.path?.join('.') || 'field'} (${err.issues?.[0]?.message || 'invalid'})`
            : (status < 500 ? err.message : 'Internal server error');
        sendJson(res, status, { error: msg }, {}, req.url?.startsWith('/api/admin'));
    }
});

server.listen(PORT, () => {
    const sanity = getSanityConfig();
    console.log(`[Happy Tummy Server] Listening on http://localhost:${PORT}/new-design/`);
    console.log(`[Happy Tummy Admin]  Login at   http://localhost:${PORT}/admin (or /new-design/admin)`);
    console.log(`[Sanity Cloud Sync]  ${sanity.configured ? `Connected (${sanity.projectId} / ${sanity.dataset})` : 'Local snapshot mode (set SANITY_PROJECT_ID & SANITY_API_WRITE_TOKEN in .env.local to sync to Sanity)'}`);
});
