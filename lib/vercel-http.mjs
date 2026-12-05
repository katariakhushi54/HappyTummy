import path from 'node:path';
import os from 'node:os';
import { getSanityConfig } from './sanity-client.mjs';
import {
    SESSION_COOKIE_NAME,
    SESSION_TTL_MS,
    verifySessionToken,
    parseCookies,
    isSameOriginRequest
} from './security.mjs';

export const SERVERLESS_CMS_CACHE = path.join(os.tmpdir(), 'happy-tummy-cms-snapshot.json');
export const SERVERLESS_UPLOADS_DIR = path.join(os.tmpdir(), 'happy-tummy-uploads');

export function securityHeaders(isAdmin = false) {
    const headers = {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
    };
    if (isAdmin) {
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, private';
        headers['X-Robots-Tag'] = 'noindex, nofollow';
    }
    return headers;
}

export function sendJson(res, statusCode, payload, extraHeaders = {}, isAdmin = false) {
    const body = JSON.stringify(payload);
    const allHeaders = {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': String(Buffer.byteLength(body)),
        ...securityHeaders(isAdmin),
        ...extraHeaders
    };
    res.writeHead(statusCode, allHeaders);
    res.end(body);
}

export async function readRawBody(req, maxBytes) {
    if (req.body && Buffer.isBuffer(req.body)) {
        if (req.body.length > maxBytes) {
            const err = new Error('Payload too large');
            err.statusCode = 413;
            throw err;
        }
        return req.body;
    }
    if (typeof req.body === 'string') {
        const buf = Buffer.from(req.body, 'utf8');
        if (buf.length > maxBytes) {
            const err = new Error('Payload too large');
            err.statusCode = 413;
            throw err;
        }
        return buf;
    }
    if (req.body && typeof req.body === 'object') {
        const buf = Buffer.from(JSON.stringify(req.body), 'utf8');
        if (buf.length > maxBytes) {
            const err = new Error('Payload too large');
            err.statusCode = 413;
            throw err;
        }
        return buf;
    }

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
            if (!done) {
                done = true;
                resolve(Buffer.concat(chunks));
            }
        });
        req.on('error', (err) => {
            if (!done) {
                done = true;
                reject(err);
            }
        });
    });
}

export async function readJsonBody(req, maxBytes = 512 * 1024) {
    if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
        const size = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
        if (size > maxBytes) {
            const err = new Error('Payload too large');
            err.statusCode = 413;
            throw err;
        }
        return req.body;
    }
    const buf = await readRawBody(req, maxBytes);
    try {
        return JSON.parse(buf.toString('utf8'));
    } catch {
        const err = new Error('Invalid JSON payload');
        err.statusCode = 400;
        throw err;
    }
}

export function getAuthenticatedSession(req) {
    const sessionSecret = process.env.SESSION_SECRET || '';
    if (!sessionSecret || sessionSecret.length < 32) return null;
    const cookies = parseCookies(req.headers.cookie || '');
    return verifySessionToken(cookies[SESSION_COOKIE_NAME], sessionSecret);
}

export function requireAdminAuth(req, res) {
    if (!isSameOriginRequest(req)) {
        sendJson(res, 403, { error: 'Origin verification failed' }, {}, true);
        return null;
    }
    if (req.headers['x-requested-with'] !== 'HappyTummyAdmin') {
        sendJson(res, 403, { error: 'Missing required CSRF header' }, {}, true);
        return null;
    }
    const session = getAuthenticatedSession(req);
    if (!session) {
        sendJson(res, 401, { error: 'Authentication required' }, {}, true);
        return null;
    }
    return session;
}

export function buildCookieHeader(token, maxAgeSec, req) {
    const isHttps = req.headers['x-forwarded-proto'] === 'https' || Boolean(req.socket?.encrypted) || Boolean(process.env.VERCEL);
    const parts = [
        `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Strict',
        `Max-Age=${maxAgeSec}`
    ];
    if (isHttps) parts.push('Secure');
    return parts.join('; ');
}

export function getPublicSanitySummary() {
    const cfg = getSanityConfig();
    return {
        configured: cfg.configured,
        projectId: cfg.projectId,
        dataset: cfg.dataset
    };
}

export { SESSION_TTL_MS };
