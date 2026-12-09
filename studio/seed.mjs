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
    heroEyebrow: 'Cakes, Pastries & Event Styling Across Nigeria',
    heroHeadline: 'We make every celebration unforgettable',
    heroSubheadline:
      'Whether it is a wedding, a milestone birthday, or a church thanksgiving, Efritin Cakes & Event World crafts the cake, small chops, mocktails, and room decor until the last guest leaves.',
    heroImage,
    aboutHeading: 'Award-winning hospitality, from the first slice to the final toast',
    aboutBio1:
      'Serving celebrations across Nigeria, Efritin Cakes & Event World is a registered baking and event outfit led by Adetola—recognized by PEPVAN for excellence in both Efritin Cakes & Events and Efritin Cocktails.',
    aboutBio2:
      'Her team pairs classic and sculpted celebration cakes with hot small chops, chilled mocktails, and full venue decoration so hosts can relax and enjoy their guests.',
    aboutImage,
    aboutCaption: 'Adetola — Award-Winning Creative Director',
    trainingHeading: 'Learn baking & event styling hands-on',
    trainingDescription:
      'Efritin Cakes & Event World trains unemployed youths in cake baking, buttercream & fondant finishing, pastries, small chops, and balloon & hall decoration.',
  });

  const pillars = [
    {
      _id: 'pillar-bakehouse',
      order: 1,
      num: '01',
      eyebrow: 'The Bakehouse',
      title: 'Wedding, Traditional & Celebration Cakes',
      description:
        'From four-tier white & gold wedding centrepieces to sculpted Yoruba traditional engagement pieces—talking drums, beaded calabashes, and aso-oke trunks—every sponge is baked from scratch.',
      highlights: [
        'Multi-tier white & gold wedding cakes',
        'Sculpted traditional engagement cakes',
        'Rich fruit, red velvet, vanilla & fudge',
      ],
      imagePath: '/images/real/traditional-wedding-cakes.webp',
      defaultService: 'Custom Cake',
    },
    {
      _id: 'pillar-hospitality',
      order: 2,
      num: '02',
      eyebrow: 'Hospitality & Bar',
      title: 'Small Chops, Pastries & Mocktail Bars',
      description:
        'Keep every table warm and welcomed. Crisp spring rolls, golden samosas, peppered beef, oven-fresh loaves, chilled fruit mocktails, and layered dessert parfaits served with care.',
      highlights: [
        'Hot small chops platters & puff-puff',
        'Signature fruit mocktails & cocktails',
        'Full buffet & reception catering',
      ],
      imagePath: '/images/mocktails-desserts.webp',
      defaultService: 'Pastries & Small Chops',
    },
    {
      _id: 'pillar-styling',
      order: 3,
      num: '03',
      eyebrow: 'The Room',
      title: 'Venue Decor, Balloons & Event Management',
      description:
        'Arrive as a guest at your own celebration. Efritin dresses the hall with draped backdrops, organic balloon garlands, crystal charger table settings, and calm day-of coordination.',
      highlights: [
        'Stage drapery & floral backdrops',
        'Custom colour-matched balloon garlands',
        'End-to-end event planning & coordination',
      ],
      imagePath: '/images/real/reception-table-decor.webp',
      defaultService: 'Event Decorations',
    },
  ];

  for (const p of pillars) {
    const image = await uploadImage(p.imagePath);
    await client.createOrReplace({
      _id: p._id,
      _type: 'servicePillar',
      order: p.order,
      num: p.num,
      eyebrow: p.eyebrow,
      title: p.title,
      description: p.description,
      highlights: p.highlights,
      image,
      imageAlt: p.title,
      defaultService: p.defaultService,
    });
  }

  const gallery = [
    {
      _id: 'gallery-80th',
      order: 1,
      title: '5-Tier 80th Milestone Celebration Cake',
      category: 'Bespoke Cakes',
      caption: 'Five-tier purple, white, and gold monogrammed centerpiece crafted for an 80th reception.',
      details: 'Custom monogram & sugar florals · Delivered & styled on site',
      imagePath: '/images/hero-80th-cake.webp',
      defaultService: 'Custom Cake',
    },
    {
      _id: 'gallery-traditional',
      order: 2,
      title: 'Traditional Engagement & 4-Tier Wedding Set',
      category: 'Bespoke Cakes',
      caption: 'Sculpted gangan talking drum, beaded calabash, aso-oke trunk, and gold-latticed wedding tiers.',
      details: 'Hand-sculpted fondant & rich fruit cake · Traditional & white wedding commission',
      imagePath: '/images/real/traditional-wedding-cakes.webp',
      defaultService: 'Custom Cake',
    },
    {
      _id: 'gallery-chops',
      order: 3,
      title: 'Small Chops & Peppered Meat Platter',
      category: 'Pastries & Bar',
      caption: 'Crisp spring rolls, golden samosas, and spiced beef prepared fresh for receptions.',
      details: 'Made-to-order reception trays · Serves 50 to 500+ guests',
      imagePath: '/images/real/small-chops-platter.webp',
      defaultService: 'Pastries & Small Chops',
    },
    {
      _id: 'gallery-reception',
      order: 4,
      title: 'Gold & Ivory Reception Styling',
      category: 'Event Styling',
      caption: 'Full table settings, crystal charger plates, floral centerpieces, and chair drapery.',
      details: 'Complete hall dressing & guest table hospitality',
      imagePath: '/images/real/reception-table-decor.webp',
      defaultService: 'Event Decorations',
    },
    {
      _id: 'gallery-floral',
      order: 5,
      title: 'Pressed-Floral Buttercream Tiers',
      category: 'Bespoke Cakes',
      caption: 'Three-tier ivory buttercream finished with pressed botanicals and subtle gold leaf.',
      details: 'Swiss meringue buttercream · Vanilla bean & berry compote',
      imagePath: '/images/hero-cake.webp',
      defaultService: 'Custom Cake',
    },
    {
      _id: 'gallery-mocktails',
      order: 6,
      title: 'Signature Mocktails & Dessert Table',
      category: 'Pastries & Bar',
      caption: 'Chilled fruit mocktails, layered dessert parfaits, and flaky pastries for event bars.',
      details: 'Freshly mixed non-alcoholic & cocktail bar service',
      imagePath: '/images/mocktails-desserts.webp',
      defaultService: 'Cocktail & Mocktail Bar',
    },
    {
      _id: 'gallery-balloon',
      order: 7,
      title: 'Organic Balloon & Paper Flower Wall',
      category: 'Event Styling',
      caption: 'Custom colour-matched balloon garlands and hand-crafted backdrop florals.',
      details: 'Birthdays, church dedications & intimate home celebrations',
      imagePath: '/images/real/balloon-arch-installation.webp',
      defaultService: 'Balloon Decoration',
    },
    {
      _id: 'gallery-pastries',
      order: 8,
      title: 'Freshly Baked Loaves & Savory Rolls',
      category: 'Pastries & Bar',
      caption: 'Herb-crusted loaves, sausage rolls, and soft dinner rolls straight from our kitchen.',
      details: 'Daily kitchen bakes & family celebration boxes',
      imagePath: '/images/real/artisan-pastries.webp',
      defaultService: 'Pastries & Small Chops',
    },
  ];

  for (const g of gallery) {
    const image = await uploadImage(g.imagePath);
    await client.createOrReplace({
      _id: g._id,
      _type: 'galleryItem',
      order: g.order,
      title: g.title,
      category: g.category,
      caption: g.caption,
      details: g.details,
      image,
      defaultService: g.defaultService,
    });
  }

  console.log('Seed complete!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
