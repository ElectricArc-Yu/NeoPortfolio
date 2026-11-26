import { projects, mediaSeries, mediaItems } from '@/content';
import { site } from '@/config/site';
import { getAssetPath } from '@/shared/lib/assetPath';

/**
 * Ordered list of images to preload before the site is revealed.
 * Order = what the visitor sees first:
 *   1. favicons  2. home-page thumbnails (by showPriority)  3. project gallery images  4. media thumbnails
 * Videos are excluded (too large; they stream on demand).
 */
export function buildAssetManifest(): string[] {
    const byPriority = [...projects].sort((a, b) => b.showPriority - a.showPriority);

    const ordered = [
        site.brand.favicon,
        ...Object.values(site.pageFavicons),
        ...byPriority.map(p => p.thumbnail),
        ...byPriority.flatMap(p => p.images ?? []),
        ...mediaSeries.map(s => s.thumbnail),
        ...mediaItems.map(i => i.thumbnail),
    ];

    const isImage = (url: string | undefined): url is string => !!url && !/\.(mp4|webm|mov)$/i.test(url);
    return [...new Set(ordered.filter(isImage).map(getAssetPath))];
}
