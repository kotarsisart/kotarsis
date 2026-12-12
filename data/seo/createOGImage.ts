import { OG_CONFIG } from "./ogConfig";

/**
 * Creates a localized Open Graph image descriptor.
 *
 * Used for both Open Graph and Twitter metadata.
 */
export function createOGImage(
  project: string,
  locale: string,
  alt: string,
) {
  return {
    url: `https://kotarsis.com/og/generated/${project}/${locale}.${OG_CONFIG.extension}`,
    width: OG_CONFIG.width,
    height: OG_CONFIG.height,
    alt,
  };
}
