export const SERVICE_NAMES = [
  'Cocktail and Mocktail',
  'Cakes',
  'Event Management',
  'Pastries',
  'Balloon Decoration',
  'Event Decorations',
  'Dessert and Ice Cream',
  'Catering Services',
  'Training',
] as const;

export type ServiceName = (typeof SERVICE_NAMES)[number];

export interface ServiceCardItem {
  id: string;
  name: ServiceName;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
  column: 1 | 2 | 3;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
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

// Strictly the 9 services from Efritin's service roster, arranged across 3 staggered editorial columns
export const SERVICES_LIST: ServiceCardItem[] = [
  // Column 1
  {
    id: 'cocktail-and-mocktail',
    name: 'Cocktail and Mocktail',
    image: '/images/real/cocktail-mocktail.webp',
    aspect: 'square',
    column: 1,
  },
  {
    id: 'pastries',
    name: 'Pastries',
    image: '/images/real/artisan-pastries.webp',
    aspect: 'portrait',
    column: 1,
  },
  {
    id: 'dessert-and-ice-cream',
    name: 'Dessert and Ice Cream',
    image: '/images/mocktails-desserts.webp',
    aspect: 'landscape',
    column: 1,
  },

  // Column 2 (Centerpiece column)
  {
    id: 'cakes',
    name: 'Cakes',
    image: '/images/real/traditional-wedding-cakes.webp',
    aspect: 'portrait',
    column: 2,
  },
  {
    id: 'balloon-decoration',
    name: 'Balloon Decoration',
    image: '/images/real/balloon-arch-installation.webp',
    aspect: 'portrait',
    column: 2,
  },
  {
    id: 'catering-services',
    name: 'Catering Services',
    image: '/images/real/small-chops-platter.webp',
    aspect: 'landscape',
    column: 2,
  },

  // Column 3
  {
    id: 'event-management',
    name: 'Event Management',
    image: '/images/real/milestone-stage-decor.webp',
    aspect: 'portrait',
    column: 3,
  },
  {
    id: 'event-decorations',
    name: 'Event Decorations',
    image: '/images/real/reception-table-decor.webp',
    aspect: 'landscape',
    column: 3,
  },
  {
    id: 'training',
    name: 'Training',
    image: '/images/adetola-awards.webp',
    aspect: 'square',
    column: 3,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'work-01',
    image: '/images/hero-80th-cake.webp',
    alt: 'Five-tier milestone celebration cake by Efritin Cakes & Event World',
  },
  {
    id: 'work-02',
    image: '/images/real/traditional-wedding-cakes.webp',
    alt: 'Traditional engagement and multi-tier wedding cake display',
  },
  {
    id: 'work-03',
    image: '/images/real/small-chops-platter.webp',
    alt: 'Freshly prepared small chops and reception platter',
  },
  {
    id: 'work-04',
    image: '/images/real/reception-table-decor.webp',
    alt: 'Reception table decoration with gold chargers and florals',
  },
  {
    id: 'work-05',
    image: '/images/hero-cake.webp',
    alt: 'Three-tier pressed-floral buttercream cake',
  },
  {
    id: 'work-06',
    image: '/images/mocktails-desserts.webp',
    alt: 'Chilled mocktails, parfaits, and pastries',
  },
  {
    id: 'work-07',
    image: '/images/real/balloon-arch-installation.webp',
    alt: 'Custom organic balloon garland and backdrop wall',
  },
  {
    id: 'work-08',
    image: '/images/real/artisan-pastries.webp',
    alt: 'Freshly baked pastries and savory rolls',
  },
  {
    id: 'work-09',
    image: '/images/real/milestone-stage-decor.webp',
    alt: 'Draped stage and floral backdrop decoration',
  },
];
