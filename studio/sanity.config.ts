import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemas';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'g2jiu5lz';
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

export default defineConfig({
  name: 'efritin-cakes-studio',
  title: 'Efritin Cakes & Event World',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website Content')
          .items([
            S.listItem()
              .title('Site Text & Hero')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.documentTypeListItem('galleryItem').title('Gallery & Works'),
            S.documentTypeListItem('servicePillar').title('Service Pillars'),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
  },
});
