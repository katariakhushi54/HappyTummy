import {
    LoginRateLimiter,
    verifyPassword,
    signSessionToken,
    isSameOriginRequest,
    sleep
} from '../../lib/security.mjs';
import {
    SESSION_TTL_MS,
    readJsonBody,
    buildCookieHeader,
    sendJson
} from '../../lib/vercel-http.mjs';

const rateLimiter = new LoginRateLimiter({
    maxAttempts: 5,
    windowMs: 15 * 60 * 1000,
    lockoutMs: 15 * 60 * 1000
});

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        sendJson(res, 405, { error: 'Method not allowed' }, {}, true);
        return;
    }
    if (!isSameOriginRequest(req) || req.headers['x-requested-with'] !== 'HappyTummyAdmin') {
        sendJson(res, 403, { error: 'Forbidden request origin' }, {}, true);
        return;
    }

    const fwd = req.headers['x-forwarded-for'];
    const ip = (typeof fwd === 'string' && fwd.split(',')[0].trim()) || req.socket?.remoteAddress || '127.0.0.1';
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
        sendJson(res, 503, { error: 'Admin password or session secret missing in server environment.' }, {}, true);
        return;
    }

    const startedAt = Date.now();
    try {
        const body = await readJsonBody(req);
        const password = typeof body?.password === 'string' ? body.password : '';
        const ok = verifyPassword(password, storedHash);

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
    } catch (err) {
        sendJson(res, err?.statusCode || 400, { error: err?.message || 'Bad request' }, {}, true);
    }
}
