import { loadCmsContent } from '../lib/sanity-client.mjs';
import { SERVERLESS_CMS_CACHE, sendJson } from '../lib/vercel-http.mjs';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        sendJson(res, 405, { error: 'Method not allowed' }, {}, false);
        return;
    }
    try {
        const { content, source } = await loadCmsContent(SERVERLESS_CMS_CACHE);
        sendJson(res, 200, { content, source }, { 'Cache-Control': 'no-cache' }, false);
    } catch (err) {
        sendJson(res, 500, { error: 'Failed to load CMS content' }, {}, false);
    }
}
