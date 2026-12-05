import { loadCmsContent, saveCmsContent } from '../../lib/sanity-client.mjs';
import {
    SERVERLESS_CMS_CACHE,
    requireAdminAuth,
    getPublicSanitySummary,
    readJsonBody,
    sendJson
} from '../../lib/vercel-http.mjs';

export default async function handler(req, res) {
    if (!requireAdminAuth(req, res)) return;

    if (req.method === 'GET') {
        try {
            const { content, source } = await loadCmsContent(SERVERLESS_CMS_CACHE);
            sendJson(res, 200, { content, source, sanity: getPublicSanitySummary() }, {}, true);
        } catch {
            sendJson(res, 500, { error: 'Failed to load CMS content' }, {}, true);
        }
        return;
    }

    if (req.method === 'PUT') {
        try {
            const body = await readJsonBody(req);
            const sanitySummary = getPublicSanitySummary();
            if (!sanitySummary.configured && process.env.VERCEL) {
                sendJson(
                    res,
                    400,
                    { error: 'Connect SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in Vercel Environment Variables to persist CMS changes in production.' },
                    {},
                    true
                );
                return;
            }
            const { content, syncedToSanity } = await saveCmsContent(SERVERLESS_CMS_CACHE, body);
            sendJson(res, 200, { ok: true, content, syncedToSanity }, {}, true);
        } catch (err) {
            const status = err?.statusCode || (err?.name === 'ZodError' ? 400 : 500);
            const msg = err?.name === 'ZodError'
                ? `Validation error: ${err.issues?.[0]?.path?.join('.') || 'field'} (${err.issues?.[0]?.message || 'invalid'})`
                : (err?.message || 'Save failed');
            sendJson(res, status, { error: msg }, {}, true);
        }
        return;
    }

    sendJson(res, 405, { error: 'Method not allowed' }, {}, true);
}
