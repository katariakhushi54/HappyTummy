import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'dist-public');
const NEW_DESIGN_DIR = path.join(ROOT_DIR, 'new-design');
const ADMIN_UI_DIR = path.join(ROOT_DIR, 'admin-ui');

async function copyRecursive(src, dest) {
    const stat = await fs.stat(src);
    if (stat.isDirectory()) {
        await fs.mkdir(dest, { recursive: true });
        const entries = await fs.readdir(src);
        for (const entry of entries) {
            await copyRecursive(path.join(src, entry), path.join(dest, entry));
        }
    } else {
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.copyFile(src, dest);
    }
}

async function main() {
    await fs.rm(OUT_DIR, { recursive: true, force: true });
    await fs.mkdir(OUT_DIR, { recursive: true });

    // Serve Happy Tummy directly at root `/` AND `/new-design/` seamlessly
    await copyRecursive(NEW_DESIGN_DIR, OUT_DIR);
    await copyRecursive(NEW_DESIGN_DIR, path.join(OUT_DIR, 'new-design'));

    // Mount secured Owner CMS UI at `/admin`, `/new-design/admin`, and `/admin-assets`
    await copyRecursive(ADMIN_UI_DIR, path.join(OUT_DIR, 'admin'));
    await copyRecursive(ADMIN_UI_DIR, path.join(OUT_DIR, 'new-design', 'admin'));
    await copyRecursive(ADMIN_UI_DIR, path.join(OUT_DIR, 'admin-assets'));

    console.log('[Vercel Build] Built dist-public seamlessly.');
}

main().catch((err) => {
    console.error('[Vercel Build] Failed:', err);
    process.exit(1);
});
