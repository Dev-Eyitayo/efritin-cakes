import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@sanity/client';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId || !token) {
  console.error('Set SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN before running seed.');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2025-01-01',
  useCdn: false,
});

const publicDir = path.resolve(import.meta.dirname, '../public');

async function uploadImage(relPath) {
  const fullPath = path.join(publicDir, relPath.replace(/^\//, ''));
  const stream = fs.createReadStream(fullPath);
  const asset = await client.assets.upload('image', stream, {
    filename: path.basename(fullPath),
  });
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } };
}

async function run() {
  console.log('Cleaning legacy servicePillar & old gallery docs...');
  await client.delete({
    query: '*[_type == "servicePillar" || (_type == "galleryItem" && !(_id in ["gallery-01","gallery-02","gallery-03","gallery-04","gallery-05","gallery-06","gallery-07","gallery-08","gallery-09"]))]',
  });

  console.log('Uploading images & seeding Sanity...');

  const heroImage = await uploadImage('/images/hero-80th-cake.webp');
  const aboutImage = await uploadImage('/images/adetola-awards.webp');

  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    brandName: 'Efritin Cakes & Event World',
    shortName: 'Efritin',
    location: 'Ibadan, Oyo State, Nigeria',
    hours: 'Mon – Sat · 9:00am – 6:00pm',
    phoneDisplay: '+234 703 565 7556',
    phoneRaw: '2347035657556',
    email: 'Efritincakes@gmail.com',
    instagramHandle: '@efritincakes_desserts',
    instagramUrl: 'https://www.instagram.com/efritincakes_desserts/',
    heroEyebrow: 'Cakes, pastries & event styling across Nigeria',
    heroHeadline: 'Custom cakes, small chops & full-room styling',
    heroSubheadline:
      'Whether it is a wedding, a milestone birthday, or a church thanksgiving, Efritin Cakes & Event World crafts the cake, pastries, mocktails, and room decor until the last guest leaves.',
    heroImage,
    aboutHeading: 'Award-winning hospitality, from the first slice to the final toast',
    aboutBio1:
      'Serving celebrations across Nigeria, Efritin Cakes & Event World is a registered baking and event outfit led by Adetola—recognized by PEPVAN for excellence in both Efritin Cakes & Events and Efritin Cocktails.',
    aboutBio2:
      'Her team pairs celebration cakes with pastries, chilled cocktails & mocktails, catering, and full venue decoration so hosts can relax and enjoy their guests.',
    aboutImage,
    aboutCaption: 'Adetola — Award-Winning Creative Director',
    trainingHeading: 'Learn baking & event styling hands-on',
    trainingDescription:
      'Efritin Cakes & Event World trains aspiring makers in cake baking, decorating, pastries, cocktails, and balloon & hall styling.',
  });

  const gallery = [
    {
      _id: 'gallery-01',
      order: 1,
      title: 'Five-tier milestone celebration cake by Efritin Cakes & Event World',
      imagePath: '/images/hero-80th-cake.webp',
    },
    {
      _id: 'gallery-02',
      order: 2,
      title: 'Traditional engagement and multi-tier wedding cake display',
      imagePath: '/images/real/traditional-wedding-cakes.webp',
    },
    {
      _id: 'gallery-03',
      order: 3,
      title: 'Freshly prepared small chops and reception platter',
      imagePath: '/images/real/small-chops-platter.webp',
    },
    {
      _id: 'gallery-04',
      order: 4,
      title: 'Reception table decoration with gold chargers and florals',
      imagePath: '/images/real/reception-table-decor.webp',
    },
    {
      _id: 'gallery-05',
      order: 5,
      title: 'Three-tier pressed-floral buttercream cake',
      imagePath: '/images/hero-cake.webp',
    },
    {
      _id: 'gallery-06',
      order: 6,
      title: 'Chilled mocktails, parfaits, and pastries',
      imagePath: '/images/mocktails-desserts.webp',
    },
    {
      _id: 'gallery-07',
      order: 7,
      title: 'Custom organic balloon garland and backdrop wall',
      imagePath: '/images/real/balloon-arch-installation.webp',
    },
    {
      _id: 'gallery-08',
      order: 8,
      title: 'Freshly baked pastries and savory rolls',
      imagePath: '/images/real/artisan-pastries.webp',
    },
    {
      _id: 'gallery-09',
      order: 9,
      title: 'Draped stage and floral backdrop decoration',
      imagePath: '/images/real/milestone-stage-decor.webp',
    },
  ];

  for (const g of gallery) {
    const image = await uploadImage(g.imagePath);
    await client.createOrReplace({
      _id: g._id,
      _type: 'galleryItem',
      order: g.order,
      title: g.title,
      image,
    });
  }

  console.log('Seed complete!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
