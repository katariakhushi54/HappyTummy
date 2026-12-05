import crypto from 'node:crypto';
import path from 'node:path';

const SCRYPT_N = 32768;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SCRYPT_KEYLEN = 64;
const SCRYPT_MAXMEM = 64 * 1024 * 1024;

export const SESSION_COOKIE_NAME = 'ht_admin_session';
export const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const PASSWORD_CHARSET_UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const PASSWORD_CHARSET_LOWER = 'abcdefghijkmnopqrstuvwxyz';
const PASSWORD_CHARSET_DIGIT = '23456789';
const PASSWORD_CHARSET_SYMBOL = '!@#$%^&*-_=+?';
const ALL_PASSWORD_CHARS =
    PASSWORD_CHARSET_UPPER +
    PASSWORD_CHARSET_LOWER +
    PASSWORD_CHARSET_DIGIT +
    PASSWORD_CHARSET_SYMBOL;

function pickRandomChar(charset) {
    const idx = crypto.randomInt(0, charset.length);
    return charset[idx];
}

/**
 * Generates an extremely high-entropy 32-character owner password (~190+ bits).
 */
export function generateStrongPassword(length = 32) {
    const chars = [
        pickRandomChar(PASSWORD_CHARSET_UPPER),
        pickRandomChar(PASSWORD_CHARSET_LOWER),
        pickRandomChar(PASSWORD_CHARSET_DIGIT),
        pickRandomChar(PASSWORD_CHARSET_SYMBOL)
    ];
    while (chars.length < length) {
        chars.push(pickRandomChar(ALL_PASSWORD_CHARS));
    }
    // Fisher-Yates shuffle using CSPRNG
    for (let i = chars.length - 1; i > 0; i--) {
        const j = crypto.randomInt(0, i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join('');
}

export function validatePasswordStrength(password) {
    if (typeof password !== 'string' || password.length < 16) {
        return { valid: false, reason: 'Password must be at least 16 characters long.' };
    }
    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
        return { valid: false, reason: 'Password must contain uppercase, lowercase, digits, and special characters.' };
    }
    return { valid: true };
}

export function hashPassword(password) {
    const salt = crypto.randomBytes(32);
    const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN, {
        N: SCRYPT_N,
        r: SCRYPT_R,
        p: SCRYPT_P,
        maxmem: SCRYPT_MAXMEM
    });
    return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString('hex')}$${derived.toString('hex')}`;
}

export function verifyPassword(password, storedHash) {
    if (typeof password !== 'string' || typeof storedHash !== 'string' || !password || !storedHash) {
        return false;
    }
    const parts = storedHash.split('$');
    if (parts.length !== 6 || parts[0] !== 'scrypt') {
        return false;
    }
    const N = Number(parts[1]);
    const r = Number(parts[2]);
    const p = Number(parts[3]);
    const saltHex = parts[4];
    const hashHex = parts[5];

    if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p) || N < 16384 || !saltHex || !hashHex) {
        return false;
    }

    const salt = Buffer.from(saltHex, 'hex');
    const expected = Buffer.from(hashHex, 'hex');
    if (salt.length < 16 || expected.length !== SCRYPT_KEYLEN) {
        return false;
    }

    const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN, {
        N,
        r,
        p,
        maxmem: SCRYPT_MAXMEM
    });
    return crypto.timingSafeEqual(derived, expected);
}

export function signSessionToken(secret, role = 'owner') {
    const now = Date.now();
    const payload = {
        sub: role,
        iat: now,
        exp: now + SESSION_TTL_MS,
        nonce: crypto.randomBytes(16).toString('hex')
    };
    const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const sig = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
    return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token, secret) {
    if (typeof token !== 'string' || typeof secret !== 'string' || !token || secret.length < 32) {
        return null;
    }
    const dotIdx = token.indexOf('.');
    if (dotIdx <= 0) return null;

    const payloadB64 = token.slice(0, dotIdx);
    const sigB64 = token.slice(dotIdx + 1);
    if (!payloadB64 || !sigB64) return null;

    const expectedSig = crypto.createHmac('sha256', secret).update(payloadB64).digest();
    let providedSig;
    try {
        providedSig = Buffer.from(sigB64, 'base64url');
    } catch {
        return null;
    }
    if (providedSig.length !== expectedSig.length || !crypto.timingSafeEqual(providedSig, expectedSig)) {
        return null;
    }

    try {
        const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
        if (!parsed || parsed.sub !== 'owner' || typeof parsed.exp !== 'number' || parsed.exp <= Date.now()) {
            return null;
        }
        return parsed;
    } catch {
        return null;
    }
}

export function parseCookies(cookieHeader) {
    const out = {};
    if (typeof cookieHeader !== 'string' || !cookieHeader) return out;
    for (const part of cookieHeader.split(';')) {
        const eqIdx = part.indexOf('=');
        if (eqIdx === -1) continue;
        const key = part.slice(0, eqIdx).trim();
        const val = part.slice(eqIdx + 1).trim();
        if (key) out[key] = decodeURIComponent(val);
    }
    return out;
}

/**
 * In-memory brute-force protection with sliding window & lockout.
 */
export class LoginRateLimiter {
    constructor({ maxAttempts = 5, windowMs = 15 * 60 * 1000, lockoutMs = 15 * 60 * 1000 } = {}) {
        this.maxAttempts = maxAttempts;
        this.windowMs = windowMs;
        this.lockoutMs = lockoutMs;
        this.attempts = new Map();
    }

    check(key) {
        const now = Date.now();
        const record = this.attempts.get(key);
        if (!record) return { allowed: true, remaining: this.maxAttempts, retryAfterSec: 0 };

        if (record.lockedUntil && record.lockedUntil > now) {
            return {
                allowed: false,
                remaining: 0,
                retryAfterSec: Math.ceil((record.lockedUntil - now) / 1000)
            };
        }

        const freshTimestamps = record.failures.filter((ts) => now - ts <= this.windowMs);
        if (freshTimestamps.length === 0) {
            this.attempts.delete(key);
            return { allowed: true, remaining: this.maxAttempts, retryAfterSec: 0 };
        }
        record.failures = freshTimestamps;
        record.lockedUntil = 0;

        return {
            allowed: true,
            remaining: Math.max(0, this.maxAttempts - freshTimestamps.length),
            retryAfterSec: 0
        };
    }

    recordFailure(key) {
        const now = Date.now();
        const record = this.attempts.get(key) || { failures: [], lockedUntil: 0 };
        record.failures = record.failures.filter((ts) => now - ts <= this.windowMs);
        record.failures.push(now);

        if (record.failures.length >= this.maxAttempts) {
            record.lockedUntil = now + this.lockoutMs;
        }
        this.attempts.set(key, record);
        return this.check(key);
    }

    reset(key) {
        this.attempts.delete(key);
    }
}

/**
 * Verifies real binary headers for PNG / JPEG / WebP images (blocks SVG/HTML payloads).
 */
export function detectSafeImageType(buf) {
    if (!Buffer.isBuffer(buf) || buf.length < 12) return null;

    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47 &&
        buf[4] === 0x0d &&
        buf[5] === 0x0a &&
        buf[6] === 0x1a &&
        buf[7] === 0x0a
    ) {
        return { ext: 'png', mime: 'image/png' };
    }

    // JPEG: FF D8 FF
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
        return { ext: 'jpg', mime: 'image/jpeg' };
    }

    // WebP: RIFF....WEBP
    if (
        buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buf.subarray(8, 12).toString('ascii') === 'WEBP'
    ) {
        return { ext: 'webp', mime: 'image/webp' };
    }

    return null;
}

export function generateSafeUploadFilename(ext) {
    return `${crypto.randomUUID()}.${ext}`;
}

export function resolvePathInsideRoot(rootDir, unsafeRelative) {
    if (typeof unsafeRelative !== 'string' || unsafeRelative.includes('\0')) return null;
    const cleanRel = unsafeRelative.replace(/^\/+/, '');
    const resolvedRoot = path.resolve(rootDir);
    const resolvedTarget = path.resolve(resolvedRoot, cleanRel);
    if (resolvedTarget !== resolvedRoot && !resolvedTarget.startsWith(resolvedRoot + path.sep)) {
        return null;
    }
    return resolvedTarget;
}

export function isSameOriginRequest(req) {
    const host = req.headers.host;
    if (!host) return false;
    const origin = req.headers.origin;
    const referer = req.headers.referer;

    if (origin) {
        try {
            return new URL(origin).host === host;
        } catch {
            return false;
        }
    }
    if (referer) {
        try {
            return new URL(referer).host === host;
        } catch {
            return false;
        }
    }
    return true;
}

export function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
