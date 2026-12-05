import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
    name: 'happy-tummy-studio',
    title: 'Happy Tummy Kitchen CMS',
    projectId: process.env.SANITY_PROJECT_ID || 'replace-with-project-id',
    dataset: process.env.SANITY_DATASET || 'production',
    plugins: [structureTool()],
    schema: {
        types: schemaTypes
    }
});
