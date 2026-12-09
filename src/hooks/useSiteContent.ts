import { useEffect, useState } from 'react';
import {
  BRAND,
  GALLERY_ITEMS,
  HOSPITALITY_PILLARS,
  type GalleryItem,
  type HospitalityPillar,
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
  pillars: HospitalityPillar[];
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
    heroEyebrow: 'Cakes, Pastries & Event Styling Across Nigeria',
    heroHeadline: 'We make every celebration unforgettable',
    heroSubheadline:
      'Whether it is a wedding, a milestone birthday, or a church thanksgiving, Efritin Cakes & Event World crafts the cake, small chops, mocktails, and room decor until the last guest leaves.',
    heroImage: '/images/hero-80th-cake.webp',
    aboutHeading: 'Award-winning hospitality, from the first slice to the final toast',
    aboutBio1:
      'Serving celebrations across Nigeria, Efritin Cakes & Event World is a registered baking and event outfit led by Adetola—recognized by PEPVAN for excellence in both Efritin Cakes & Events and Efritin Cocktails.',
    aboutBio2:
      'Her team pairs classic and sculpted celebration cakes with hot small chops, chilled mocktails, and full venue decoration so hosts can relax and enjoy their guests.',
    aboutImage: '/images/adetola-awards.webp',
    aboutCaption: 'Adetola — Award-Winning Creative Director',
    trainingHeading: 'Learn baking & event styling hands-on',
    trainingDescription:
      'Efritin Cakes & Event World trains unemployed youths in cake baking, buttercream & fondant finishing, pastries, small chops, and balloon & hall decoration.',
  },
  pillars: HOSPITALITY_PILLARS,
  gallery: GALLERY_ITEMS,
};

const CONTENT_QUERY = `{
  "settings": *[_type == "siteSettings"][0],
  "pillars": *[_type == "servicePillar"] | order(order asc),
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
              brandName: s.brandName || DEFAULT_SITE_CONTENT.settings.brandName,
              shortName: s.shortName || DEFAULT_SITE_CONTENT.settings.shortName,
              location: s.location || DEFAULT_SITE_CONTENT.settings.location,
              hours: s.hours || DEFAULT_SITE_CONTENT.settings.hours,
              phoneDisplay: s.phoneDisplay || DEFAULT_SITE_CONTENT.settings.phoneDisplay,
              phoneRaw: s.phoneRaw || DEFAULT_SITE_CONTENT.settings.phoneRaw,
              email: s.email || DEFAULT_SITE_CONTENT.settings.email,
              instagramHandle: s.instagramHandle || DEFAULT_SITE_CONTENT.settings.instagramHandle,
              instagramUrl: s.instagramUrl || DEFAULT_SITE_CONTENT.settings.instagramUrl,
              heroEyebrow: s.heroEyebrow || DEFAULT_SITE_CONTENT.settings.heroEyebrow,
              heroHeadline: s.heroHeadline || DEFAULT_SITE_CONTENT.settings.heroHeadline,
              heroSubheadline: s.heroSubheadline || DEFAULT_SITE_CONTENT.settings.heroSubheadline,
              heroImage: resolveSanityImage(
                s.heroImage,
                DEFAULT_SITE_CONTENT.settings.heroImage,
                1600
              ),
              aboutHeading: s.aboutHeading || DEFAULT_SITE_CONTENT.settings.aboutHeading,
              aboutBio1: s.aboutBio1 || DEFAULT_SITE_CONTENT.settings.aboutBio1,
              aboutBio2: s.aboutBio2 || DEFAULT_SITE_CONTENT.settings.aboutBio2,
              aboutImage: resolveSanityImage(
                s.aboutImage,
                DEFAULT_SITE_CONTENT.settings.aboutImage,
                1000
              ),
              aboutCaption: s.aboutCaption || DEFAULT_SITE_CONTENT.settings.aboutCaption,
              trainingHeading: s.trainingHeading || DEFAULT_SITE_CONTENT.settings.trainingHeading,
              trainingDescription:
                s.trainingDescription || DEFAULT_SITE_CONTENT.settings.trainingDescription,
            }
          : DEFAULT_SITE_CONTENT.settings;

        const mappedPillars: HospitalityPillar[] =
          Array.isArray(data.pillars) && data.pillars.length > 0
            ? data.pillars.map((p: Record<string, unknown>, idx: number) => {
                const fallback = HOSPITALITY_PILLARS[idx] ?? HOSPITALITY_PILLARS[0];
                return {
                  id: (p._id as string) || fallback.id,
                  num: (p.num as string) || String(idx + 1).padStart(2, '0'),
                  eyebrow: (p.eyebrow as string) || fallback.eyebrow,
                  title: (p.title as string) || fallback.title,
                  description: (p.description as string) || fallback.description,
                  highlights: Array.isArray(p.highlights)
                    ? (p.highlights as string[])
                    : fallback.highlights,
                  image: resolveSanityImage(p.image, fallback.image, 1200),
                  imageAlt: (p.imageAlt as string) || (p.title as string) || fallback.imageAlt,
                  defaultService: (p.defaultService as string) || fallback.defaultService,
                };
              })
            : DEFAULT_SITE_CONTENT.pillars;

        const mappedGallery: GalleryItem[] =
          Array.isArray(data.gallery) && data.gallery.length > 0
            ? data.gallery.map((g: Record<string, unknown>, idx: number) => {
                const fallback = GALLERY_ITEMS[idx % GALLERY_ITEMS.length];
                return {
                  id: (g._id as string) || `item-${idx}`,
                  title: (g.title as string) || fallback.title,
                  category: (g.category as GalleryItem['category']) || 'Bespoke Cakes',
                  caption: (g.caption as string) || '',
                  details: (g.details as string) || '',
                  image: resolveSanityImage(g.image, fallback.image, 1200),
                  aspect: (g.aspect as GalleryItem['aspect']) || 'square',
                  defaultService: (g.defaultService as string) || 'Custom Cake',
                };
              })
            : DEFAULT_SITE_CONTENT.gallery;

        setContent({
          settings: mergedSettings,
          pillars: mappedPillars,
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
