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
    defineField({ name: 'phoneRaw', title: 'WhatsApp Number (digits only, e.g. 2347035657556)', type: 'string' }),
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

export const servicePillar = defineType({
  name: 'servicePillar',
  title: 'Service Pillar',
  type: 'document',
  fields: [
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
    defineField({ name: 'num', title: 'Number Label (e.g. 01)', type: 'string' }),
    defineField({ name: 'eyebrow', title: 'Eyebrow (e.g. The Bakehouse)', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({
      name: 'highlights',
      title: 'Key Highlights',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'image',
      title: 'Showcase Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'imageAlt', title: 'Image Description (for accessibility)', type: 'string' }),
    defineField({
      name: 'defaultService',
      title: 'Default Booking Service',
      type: 'string',
      options: {
        list: [
          'Custom Cake',
          'Pastries & Small Chops',
          'Cocktail & Mocktail Bar',
          'Dessert & Ice Cream',
          'Balloon Decoration',
          'Event Decorations',
          'Catering Services',
          'Full Event Management',
        ],
      },
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
});

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Gallery Work',
  type: 'document',
  fields: [
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Bespoke Cakes', 'Pastries & Bar', 'Event Styling'],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'caption', title: 'Short Story (shown on hover)', type: 'text', rows: 2 }),
    defineField({ name: 'details', title: 'Craft Details (shown in lightbox)', type: 'string' }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'defaultService',
      title: 'Pre-selected Service When Booking',
      type: 'string',
      options: {
        list: [
          'Custom Cake',
          'Pastries & Small Chops',
          'Cocktail & Mocktail Bar',
          'Dessert & Ice Cream',
          'Balloon Decoration',
          'Event Decorations',
          'Catering Services',
          'Full Event Management',
        ],
      },
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
});

export const schemaTypes = [siteSettings, servicePillar, galleryItem];
