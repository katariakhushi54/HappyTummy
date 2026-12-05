import fs from 'node:fs/promises';
import path from 'node:path';
import { CmsContentSchema, DEFAULT_CMS_CONTENT } from './cms-defaults.mjs';

const MASTER_DOC_ID = 'happyTummyMasterConfig';
const MASTER_DOC_TYPE = 'happyTummySite';

export function getSanityConfig() {
    const projectId = (process.env.SANITY_PROJECT_ID || '').trim();
    const dataset = (process.env.SANITY_DATASET || 'production').trim();
    const token = (process.env.SANITY_API_WRITE_TOKEN || '').trim();

    const validProject = /^[a-z0-9-]+$/.test(projectId);
    const validDataset = /^[a-z0-9_-]+$/.test(dataset);

    return {
        configured: Boolean(validProject && validDataset && token.length >= 16),
        projectId: validProject ? projectId : '',
        dataset: validDataset ? dataset : 'production',
        hasToken: token.length >= 16,
        token
    };
}

async function readLocalSnapshot(localFilePath) {
    try {
        const raw = await fs.readFile(localFilePath, 'utf8');
        const parsed = JSON.parse(raw);
        const checked = CmsContentSchema.safeParse(parsed);
        if (checked.success) return checked.data;
    } catch {
        // Fallback to seed defaults below
    }
    return structuredClone(DEFAULT_CMS_CONTENT);
}

async function writeLocalSnapshot(localFilePath, content) {
    const dir = path.dirname(localFilePath);
    await fs.mkdir(dir, { recursive: true });
    const tmpPath = `${localFilePath}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(content, null, 2), { encoding: 'utf8', mode: 0o600 });
    await fs.rename(tmpPath, localFilePath);
}

export async function fetchFromSanity() {
    const cfg = getSanityConfig();
    if (!cfg.configured) return null;

    const groq = `*[_id == $id][0]`;
    const url = new URL(`https://${cfg.projectId}.api.sanity.io/v2024-01-01/data/query/${cfg.dataset}`);
    url.searchParams.set('query', groq);
    url.searchParams.set('$id', JSON.stringify(MASTER_DOC_ID));

    const res = await fetch(url, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${cfg.token}`
        },
        signal: AbortSignal.timeout(6000)
    });

    if (!res.ok) {
        throw new Error(`Sanity query failed (${res.status})`);
    }
    const json = await res.json();
    if (!json || !json.result || !json.result.payloadJson) {
        return null;
    }
    const parsed = JSON.parse(json.result.payloadJson);
    const checked = CmsContentSchema.safeParse(parsed);
    if (!checked.success) return null;
    return checked.data;
}

export async function pushToSanity(validatedContent) {
    const cfg = getSanityConfig();
    if (!cfg.configured) return false;

    const mutations = [
        {
            createOrReplace: {
                _id: MASTER_DOC_ID,
                _type: MASTER_DOC_TYPE,
                updatedAt: validatedContent.updatedAt,
                brandName: validatedContent.site.brandName,
                payloadJson: JSON.stringify(validatedContent),
                // Structured Sanity fields synced cleanly for Studio inspection too:
                site: validatedContent.site,
                timingsAndDelivery: validatedContent.timingsAndDelivery,
                contact: validatedContent.contact,
                hero: validatedContent.hero,
                promise: validatedContent.promise,
                menuCopy: validatedContent.menuCopy,
                reviews: validatedContent.reviews,
                categories: validatedContent.categories.map((cat) => ({ _key: cat.id, ...cat })),
                dishes: validatedContent.dishes.map((dish) => ({ _key: dish.id, ...dish })),
                docs: {
                    ...validatedContent.docs,
                    faqs: validatedContent.docs.faqs.map((faq, idx) => ({ _key: `faq-${idx}`, ...faq })),
                    refundsCards: validatedContent.docs.refundsCards.map((card, idx) => ({ _key: `ref-${idx}`, ...card }))
                }
            }
        }
    ];

    const url = `https://${cfg.projectId}.api.sanity.io/v2024-01-01/data/mutate/${cfg.dataset}`;
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.token}`
        },
        body: JSON.stringify({ mutations }),
        signal: AbortSignal.timeout(8000)
    });

    if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Sanity mutation failed (${res.status}): ${text.slice(0, 200)}`);
    }
    return true;
}

export async function loadCmsContent(localFilePath) {
    const cfg = getSanityConfig();
    if (cfg.configured) {
        try {
            const remote = await fetchFromSanity();
            if (remote) {
                await writeLocalSnapshot(localFilePath, remote).catch(() => {});
                return { content: remote, source: 'sanity' };
            }
        } catch (err) {
            console.warn('[CMS] Sanity read fallback to local snapshot:', err.message);
        }
    }
    const local = await readLocalSnapshot(localFilePath);
    return { content: local, source: cfg.configured ? 'local-fallback' : 'local' };
}

export async function saveCmsContent(localFilePath, rawPayload) {
    // Load persisted UI/UX layout & site shell state so admin mutations cannot alter site chrome
    const { content: existing } = await loadCmsContent(localFilePath);
    const existingDishMap = new Map((existing.dishes || []).map((d) => [d.id, d]));

    const incomingDishes = Array.isArray(rawPayload?.dishes) ? rawPayload.dishes : existing.dishes;
    const sanitizedDishes = incomingDishes.map((d) => {
        const prev = existingDishMap.get(d?.id);
        return {
            ...d,
            // Lock showcase theme palette & animated garnishes to curated defaults/existing values
            themeClass: prev?.themeClass || DEFAULT_CMS_CONTENT.dishes.find((x) => x.id === d?.id)?.themeClass || 'theme-falafel',
            garnishes: prev?.garnishes || DEFAULT_CMS_CONTENT.dishes.find((x) => x.id === d?.id)?.garnishes
        };
    });

    const candidate = {
        ...existing,
        updatedAt: new Date().toISOString(),
        categories: Array.isArray(rawPayload?.categories) ? rawPayload.categories : existing.categories,
        dishes: sanitizedDishes,
        reviews: {
            ...existing.reviews,
            items: Array.isArray(rawPayload?.reviews?.items) ? rawPayload.reviews.items : existing.reviews.items
        },
        docs: {
            ...existing.docs,
            faqs: Array.isArray(rawPayload?.docs?.faqs) ? rawPayload.docs.faqs : existing.docs.faqs,
            refundsCards: Array.isArray(rawPayload?.docs?.refundsCards) ? rawPayload.docs.refundsCards : existing.docs.refundsCards,
            termsPricingText: rawPayload?.docs?.termsPricingText ?? existing.docs.termsPricingText,
            allergenHeading: rawPayload?.docs?.allergenHeading ?? existing.docs.allergenHeading,
            allergenText: rawPayload?.docs?.allergenText ?? existing.docs.allergenText,
            termsLiabilityText: rawPayload?.docs?.termsLiabilityText ?? existing.docs.termsLiabilityText,
            privacyCollectText: rawPayload?.docs?.privacyCollectText ?? existing.docs.privacyCollectText,
            privacySharingText: rawPayload?.docs?.privacySharingText ?? existing.docs.privacySharingText,
            privacyRightsText: rawPayload?.docs?.privacyRightsText ?? existing.docs.privacyRightsText
        }
    };

    const validated = CmsContentSchema.parse(candidate);
    await writeLocalSnapshot(localFilePath, validated);

    const cfg = getSanityConfig();
    let syncedToSanity = false;
    if (cfg.configured) {
        syncedToSanity = await pushToSanity(validated);
    }
    return { content: validated, syncedToSanity };
}

export async function uploadImageAsset({ buffer, mimeType, filename, uploadsDir }) {
    const cfg = getSanityConfig();
    if (cfg.configured) {
        const url = new URL(`https://${cfg.projectId}.api.sanity.io/v2024-01-01/assets/images/${cfg.dataset}`);
        url.searchParams.set('filename', filename);

        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': mimeType,
                Authorization: `Bearer ${cfg.token}`
            },
            body: buffer,
            signal: AbortSignal.timeout(15000)
        });

        if (!res.ok) {
            const text = await res.text().catch(() => '');
            throw new Error(`Sanity image upload failed (${res.status}): ${text.slice(0, 200)}`);
        }
        const json = await res.json();
        const cdnUrl = json?.document?.url;
        if (typeof cdnUrl === 'string' && cdnUrl.startsWith('https://')) {
            return { url: cdnUrl, storage: 'sanity' };
        }
    }

    await fs.mkdir(uploadsDir, { recursive: true });
    const targetPath = path.join(uploadsDir, filename);
    await fs.writeFile(targetPath, buffer, { mode: 0o644 });
    return { url: `/cms-uploads/${filename}`, storage: 'local' };
}
