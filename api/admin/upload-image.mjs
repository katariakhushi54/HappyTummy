import { getSanityConfig, uploadImageAsset } from '../../lib/sanity-client.mjs';
import { detectSafeImageType, generateSafeUploadFilename } from '../../lib/security.mjs';
import { SERVERLESS_UPLOADS_DIR, requireAdminAuth, readRawBody, sendJson } from '../../lib/vercel-http.mjs';

export const config = {
    api: {
        bodyParser: false
    }
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        sendJson(res, 405, { error: 'Method not allowed' }, {}, true);
        return;
    }
    if (!requireAdminAuth(req, res)) return;

    const sanityCfg = getSanityConfig();
    if (!sanityCfg.configured && process.env.VERCEL) {
        sendJson(
            res,
            400,
            { error: 'Image uploads in Vercel production require SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN.' },
            {},
            true
        );
        return;
    }

    try {
        const buf = await readRawBody(req, 5 * 1024 * 1024);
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
            uploadsDir: SERVERLESS_UPLOADS_DIR
        });
        sendJson(res, 200, { ok: true, url: uploaded.url, storage: uploaded.storage }, {}, true);
    } catch (err) {
        sendJson(res, err?.statusCode || 500, { error: err?.message || 'Upload failed' }, {}, true);
    }
}
