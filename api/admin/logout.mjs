import { isSameOriginRequest } from '../../lib/security.mjs';
import { buildCookieHeader, sendJson } from '../../lib/vercel-http.mjs';

export default function handler(req, res) {
    if (req.method !== 'POST') {
        sendJson(res, 405, { error: 'Method not allowed' }, {}, true);
        return;
    }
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
}
