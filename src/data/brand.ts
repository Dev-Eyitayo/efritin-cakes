export interface GalleryItem {
  id: string;
  title: string;
  category: 'Bespoke Cakes' | 'Pastries & Bar' | 'Event Styling';
  caption: string;
  details: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  defaultService: string;
}

export interface HospitalityPillar {
  id: string;
  num: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  defaultService: string;
}

export const BRAND = {
  name: 'Efritin Cakes & Event World',
  shortName: 'Efritin',
  tagline: 'Event Everything',
  director: 'Adetola',
  location: 'Ibadan, Oyo State, Nigeria',
  hours: 'Mon – Sat · 9:00am – 6:00pm',
  phoneDisplay: '+234 703 565 7556',
  phoneRaw: '2347035657556',
  email: 'Efritincakes@gmail.com',
  instagramHandle: '@efritincakes_desserts',
  instagramUrl: 'https://www.instagram.com/efritincakes_desserts/',
};

export const HOSPITALITY_PILLARS: HospitalityPillar[] = [
  {
    id: 'bakehouse',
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
    image: '/images/real/traditional-wedding-cakes.webp',
    imageAlt: 'Sculpted Yoruba traditional engagement cake alongside a 4-tier wedding cake',
    defaultService: 'Custom Cake',
  },
  {
    id: 'hospitality',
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
    image: '/images/mocktails-desserts.webp',
    imageAlt: 'Chilled berry and citrus mocktails served with dessert parfaits and pastries',
    defaultService: 'Pastries & Small Chops',
  },
  {
    id: 'styling',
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
    image: '/images/real/reception-table-decor.webp',
    imageAlt: 'Gold and ivory reception table setting with floral centerpieces',
    defaultService: 'Event Decorations',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '80th-cake',
    title: 'Milestone Celebration Cake',
    category: 'Bespoke Cakes',
    caption: 'Five-tier purple, white, and gold monogrammed centerpiece crafted for an 80th reception.',
    details: 'Custom monogram & sugar florals · Delivered & styled on site',
    image: '/images/hero-80th-cake.webp',
    aspect: 'tall',
    defaultService: 'Custom Cake',
  },
  {
    id: 'traditional-wedding',
    title: 'Traditional Engagement & 4-Tier Wedding Set',
    category: 'Bespoke Cakes',
    caption: 'Sculpted gangan talking drum, beaded calabash, aso-oke trunk, and gold-latticed wedding tiers.',
    details: 'Hand-sculpted fondant & rich fruit cake · Traditional & white wedding commission',
    image: '/images/real/traditional-wedding-cakes.webp',
    aspect: 'wide',
    defaultService: 'Custom Cake',
  },
  {
    id: 'small-chops',
    title: 'Small Chops & Peppered Meat Platter',
    category: 'Pastries & Bar',
    caption: 'Crisp spring rolls, golden samosas, and spiced beef prepared fresh for receptions.',
    details: 'Made-to-order reception trays · Serves 50 to 500+ guests',
    image: '/images/real/small-chops-platter.webp',
    aspect: 'square',
    defaultService: 'Pastries & Small Chops',
  },
  {
    id: 'reception-tables',
    title: 'Gold & Ivory Reception Styling',
    category: 'Event Styling',
    caption: 'Full table settings, crystal charger plates, floral centerpieces, and chair drapery.',
    details: 'Complete hall dressing & guest table hospitality',
    image: '/images/real/reception-table-decor.webp',
    aspect: 'wide',
    defaultService: 'Event Decorations',
  },
  {
    id: 'floral-buttercream',
    title: 'Pressed-Floral Buttercream Tiers',
    category: 'Bespoke Cakes',
    caption: 'Three-tier ivory buttercream finished with pressed botanicals and subtle gold leaf.',
    details: 'Swiss meringue buttercream · Vanilla bean & berry compote',
    image: '/images/hero-cake.webp',
    aspect: 'wide',
    defaultService: 'Custom Cake',
  },
  {
    id: 'mocktails-spread',
    title: 'Signature Mocktails & Dessert Table',
    category: 'Pastries & Bar',
    caption: 'Chilled fruit mocktails, layered dessert parfaits, and flaky pastries for event bars.',
    details: 'Freshly mixed non-alcoholic & cocktail bar service',
    image: '/images/mocktails-desserts.webp',
    aspect: 'square',
    defaultService: 'Cocktail & Mocktail Bar',
  },
  {
    id: 'balloon-arch',
    title: 'Organic Balloon & Paper Flower Wall',
    category: 'Event Styling',
    caption: 'Custom colour-matched balloon garlands and hand-crafted backdrop florals.',
    details: 'Birthdays, church dedications & intimate home celebrations',
    image: '/images/real/balloon-arch-installation.webp',
    aspect: 'tall',
    defaultService: 'Balloon Decoration',
  },
  {
    id: 'artisan-pastries',
    title: 'Freshly Baked Loaves & Savory Rolls',
    category: 'Pastries & Bar',
    caption: 'Herb-crusted loaves, sausage rolls, and soft dinner rolls straight from our kitchen.',
    details: 'Daily kitchen bakes & family celebration boxes',
    image: '/images/real/artisan-pastries.webp',
    aspect: 'wide',
    defaultService: 'Pastries & Small Chops',
  },
];

export const OCCASIONS = [
  'Wedding & Traditional Engagement',
  'Birthday Celebration',
  'Wedding Anniversary',
  'Naming / Dedication / Thanksgiving',
  'Corporate or Church Event',
  'Youth Baking & Event Training',
] as const;

export const SERVICE_OPTIONS = [
  'Custom Cake',
  'Pastries & Small Chops',
  'Cocktail & Mocktail Bar',
  'Dessert & Ice Cream',
  'Balloon Decoration',
  'Event Decorations',
  'Catering Services',
  'Full Event Management',
] as const;

export const CAKE_FLAVOURS = [
  'Rich Fruit Cake',
  'Red Velvet',
  'Madagascar Vanilla',
  'Chocolate Fudge',
  'Coconut & Cream',
  'Marble Sponge',
] as const;
