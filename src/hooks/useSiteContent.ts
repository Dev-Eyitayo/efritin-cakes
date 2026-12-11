import { useEffect, useState } from 'react';
import {
  BRAND,
  GALLERY_ITEMS,
  SERVICES_LIST,
  type GalleryItem,
  type ServiceCardItem,
} from '../data/brand';
import { isSanityConfigured, resolveSanityImage, sanityClient } from '../lib/sanity';

export interface SiteSettings {
  brandName: string;
  shortName: string;
  location: string;
  hours: string;
  phoneDisplay: string;
  phoneRaw: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  aboutHeading: string;
  aboutBio1: string;
  aboutBio2: string;
  aboutImage: string;
  aboutCaption: string;
  trainingHeading: string;
  trainingDescription: string;
}

export interface SiteContent {
  settings: SiteSettings;
  services: ServiceCardItem[];
  gallery: GalleryItem[];
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  settings: {
    brandName: BRAND.name,
    shortName: BRAND.shortName,
    location: BRAND.location,
    hours: BRAND.hours,
    phoneDisplay: BRAND.phoneDisplay,
    phoneRaw: BRAND.phoneRaw,
    email: BRAND.email,
    instagramHandle: BRAND.instagramHandle,
    instagramUrl: BRAND.instagramUrl,
    heroEyebrow: 'Cakes, pastries & event styling across Nigeria',
    heroHeadline: 'Custom cakes, small chops & full-room styling',
    heroSubheadline:
      'Whether it is a wedding, a milestone birthday, or a church thanksgiving, Efritin Cakes & Event World crafts the cake, pastries, mocktails, and room decor until the last guest leaves.',
    heroImage: '/images/hero-80th-cake.webp',
    aboutHeading: 'Award-winning hospitality, from the first slice to the final toast',
    aboutBio1:
      'Serving celebrations across Nigeria, Efritin Cakes & Event World is a registered baking and event outfit led by Adetola—recognized by PEPVAN for excellence in both Efritin Cakes & Events and Efritin Cocktails.',
    aboutBio2:
      'Her team pairs celebration cakes with pastries, chilled cocktails & mocktails, catering, and full venue decoration so hosts can relax and enjoy their guests.',
    aboutImage: '/images/adetola-awards.webp',
    aboutCaption: 'Adetola — Award-Winning Creative Director',
    trainingHeading: 'Learn baking & event styling hands-on',
    trainingDescription:
      'Efritin Cakes & Event World trains aspiring makers in cake baking, decorating, pastries, cocktails, and balloon & hall styling.',
  },
  services: SERVICES_LIST,
  gallery: GALLERY_ITEMS,
};

const CONTENT_QUERY = `{
  "settings": *[_type == "siteSettings"][0],
  "gallery": *[_type == "galleryItem"] | order(order asc)
}`;

export function useSiteContent(): SiteContent {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);

  useEffect(() => {
    if (!isSanityConfigured || !sanityClient) return;

    let cancelled = false;
    sanityClient
      .fetch(CONTENT_QUERY)
      .then((data) => {
        if (cancelled || !data) return;

        const s = data.settings;
        const mergedSettings: SiteSettings = s
          ? {
              brandName: s.brandName ?? DEFAULT_SITE_CONTENT.settings.brandName,
              shortName: s.shortName ?? DEFAULT_SITE_CONTENT.settings.shortName,
              location: s.location ?? DEFAULT_SITE_CONTENT.settings.location,
              hours: s.hours ?? DEFAULT_SITE_CONTENT.settings.hours,
              phoneDisplay: s.phoneDisplay ?? DEFAULT_SITE_CONTENT.settings.phoneDisplay,
              phoneRaw: s.phoneRaw ?? DEFAULT_SITE_CONTENT.settings.phoneRaw,
              email: s.email ?? DEFAULT_SITE_CONTENT.settings.email,
              instagramHandle: s.instagramHandle ?? DEFAULT_SITE_CONTENT.settings.instagramHandle,
              instagramUrl: s.instagramUrl ?? DEFAULT_SITE_CONTENT.settings.instagramUrl,
              heroEyebrow: s.heroEyebrow ?? DEFAULT_SITE_CONTENT.settings.heroEyebrow,
              heroHeadline: s.heroHeadline ?? DEFAULT_SITE_CONTENT.settings.heroHeadline,
              heroSubheadline: s.heroSubheadline ?? DEFAULT_SITE_CONTENT.settings.heroSubheadline,
              heroImage: resolveSanityImage(
                s.heroImage,
                DEFAULT_SITE_CONTENT.settings.heroImage,
                1600
              ),
              aboutHeading: s.aboutHeading ?? DEFAULT_SITE_CONTENT.settings.aboutHeading,
              aboutBio1: s.aboutBio1 ?? DEFAULT_SITE_CONTENT.settings.aboutBio1,
              aboutBio2: s.aboutBio2 ?? DEFAULT_SITE_CONTENT.settings.aboutBio2,
              aboutImage: resolveSanityImage(
                s.aboutImage,
                DEFAULT_SITE_CONTENT.settings.aboutImage,
                1000
              ),
              aboutCaption: s.aboutCaption ?? DEFAULT_SITE_CONTENT.settings.aboutCaption,
              trainingHeading: s.trainingHeading ?? DEFAULT_SITE_CONTENT.settings.trainingHeading,
              trainingDescription:
                s.trainingDescription ?? DEFAULT_SITE_CONTENT.settings.trainingDescription,
            }
          : DEFAULT_SITE_CONTENT.settings;

        const mappedGallery: GalleryItem[] =
          Array.isArray(data.gallery) && data.gallery.length > 0
            ? data.gallery.map((g: Record<string, unknown>, idx: number) => {
                const fallback = GALLERY_ITEMS[idx % GALLERY_ITEMS.length];
                return {
                  id: (g._id as string) || `item-${idx}`,
                  image: resolveSanityImage(g.image, fallback.image, 1200),
                  alt: (g.title as string) || fallback.alt,
                };
              })
            : DEFAULT_SITE_CONTENT.gallery;

        setContent({
          settings: mergedSettings,
          services: DEFAULT_SITE_CONTENT.services,
          gallery: mappedGallery,
        });
      })
      .catch(() => {
        // Keep static fallback content if CMS is unreachable
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return content;
}
