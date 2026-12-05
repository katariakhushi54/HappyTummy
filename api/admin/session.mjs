import { getAuthenticatedSession, getPublicSanitySummary, sendJson } from '../../lib/vercel-http.mjs';

export default function handler(req, res) {
    if (req.method !== 'GET') {
        sendJson(res, 405, { error: 'Method not allowed' }, {}, true);
        return;
    }
    const session = getAuthenticatedSession(req);
    sendJson(
        res,
        200,
        {
            authenticated: Boolean(session),
            passwordConfigured: Boolean(process.env.ADMIN_PASSWORD_HASH),
            sanity: getPublicSanitySummary()
        },
        {},
        true
    );
}
