import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.VITE_SANITY_DATASET as string | undefined) || 'production';

export const isSanityConfigured = Boolean(projectId && projectId.trim().length > 0);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId: projectId!.trim(),
      dataset,
      apiVersion: '2025-01-01',
      useCdn: true,
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function resolveSanityImage(
  source: unknown,
  fallbackUrl: string,
  width = 1200
): string {
  if (!source || !builder) return fallbackUrl;
  if (typeof source === 'string') return source;
  try {
    return builder.image(source as Parameters<typeof builder.image>[0]).width(width).auto('format').quality(85).url();
  } catch {
    return fallbackUrl;
  }
}
