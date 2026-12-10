/**
 * The Christmas logos, loaded only if their files exist.
 *
 * import.meta.glob lists whatever is in src/assets/christmas/ at build time
 * (not its source/ folder), so a missing file is not an import error: the
 * lookup returns undefined, the default logo stays in that place, and the
 * build prints a note saying so. The default logo file is never read or
 * changed here.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { season } from '../../config/season';

const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/christmas/*.{png,webp,jpg,jpeg}', {
  eager: true,
});

const warned = new Set<string>();

export type SeasonSurface = 'onDark' | 'onLight';

/** The Christmas logo for a surface, or undefined if its file is missing. */
export function seasonLogoAsset(surface: SeasonSurface): ImageMetadata | undefined {
  const { file } = season.logos[surface];
  const hit = Object.entries(files).find(([path]) => path.endsWith(`/${file}`));
  if (!hit && !warned.has(file)) {
    warned.add(file);
    console.warn(
      `[season] src/assets/christmas/${file} not found: the default logo is kept on ${surface === 'onDark' ? 'dark' : 'light'} surfaces.`,
    );
  }
  return hit?.[1].default;
}

export interface SeasonLogoImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

/**
 * WebP at 1x and 2x for a logo whose default is shown `logoHeight` px tall.
 * The artwork is drawn wider than the default logo's box by the configured
 * width percentage. Called with the same arguments by the logo itself and by
 * the <head> preload, so both name the same URLs and nothing downloads twice.
 */
export async function prepareSeasonLogo(
  surface: SeasonSurface,
  logoHeight: number,
  logoRatio: number,
): Promise<SeasonLogoImage | undefined> {
  const asset = seasonLogoAsset(surface);
  if (!asset) return undefined;
  const width = Math.round(logoHeight * logoRatio * (season.logos[surface].width / 100));
  const [x1, x2] = await Promise.all([
    getImage({ src: asset, width, format: 'webp' }),
    getImage({ src: asset, width: width * 2, format: 'webp' }),
  ]);
  return {
    src: x1.src,
    srcSet: `${x1.src} 1x, ${x2.src} 2x`,
    width: Number(x1.attributes.width ?? width),
    height: Number(x1.attributes.height ?? Math.round((width * asset.height) / asset.width)),
  };
}
