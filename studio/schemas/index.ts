import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Text & Hero',
  type: 'document',
  fields: [
    defineField({ name: 'brandName', title: 'Brand Name', type: 'string' }),
    defineField({ name: 'shortName', title: 'Short Name', type: 'string' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'hours', title: 'Open Hours', type: 'string' }),
    defineField({ name: 'phoneDisplay', title: 'Phone (Display)', type: 'string' }),
    defineField({
      name: 'phoneRaw',
      title: 'WhatsApp Number (digits only, e.g. 2347035657556)',
      type: 'string',
    }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'instagramHandle', title: 'Instagram Handle', type: 'string' }),
    defineField({ name: 'instagramUrl', title: 'Instagram URL', type: 'url' }),
    defineField({ name: 'heroEyebrow', title: 'Hero Eyebrow', type: 'string' }),
    defineField({ name: 'heroHeadline', title: 'Hero Headline', type: 'string' }),
    defineField({ name: 'heroSubheadline', title: 'Hero Subheadline', type: 'text', rows: 3 }),
    defineField({
      name: 'heroImage',
      title: 'Hero Background Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'aboutHeading', title: 'About Adetola Heading', type: 'string' }),
    defineField({ name: 'aboutBio1', title: 'About Paragraph 1', type: 'text', rows: 3 }),
    defineField({ name: 'aboutBio2', title: 'About Paragraph 2', type: 'text', rows: 3 }),
    defineField({
      name: 'aboutImage',
      title: 'About Adetola Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'aboutCaption', title: 'About Photo Caption', type: 'string' }),
    defineField({ name: 'trainingHeading', title: 'Training Section Heading', type: 'string' }),
    defineField({ name: 'trainingDescription', title: 'Training Description', type: 'text', rows: 3 }),
  ],
});

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Gallery Photo',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'title',
      title: 'Short Alt Text (optional, for accessibility)',
      type: 'string',
    }),
    defineField({ name: 'order', title: 'Display Order (optional)', type: 'number' }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
    prepare({ title, media }) {
      return {
        title: title || 'Gallery Photo',
        media,
      };
    },
  },
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
});

export const schemaTypes = [siteSettings, galleryItem];
