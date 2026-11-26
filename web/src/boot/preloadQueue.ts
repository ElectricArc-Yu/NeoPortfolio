export interface PreloadEvent {
    url: string;
    ok: boolean;
    done: number;
    total: number;
}

interface PreloadOptions {
    /** Images loading at the same time. Low enough that early items finish first. */
    concurrency?: number;
    /** Give up on a single image after this long (counts as not ok). */
    timeoutMs?: number;
    onProgress?: (event: PreloadEvent) => void;
}

type ImageLoader = (url: string, timeoutMs: number) => Promise<boolean>;

/** Loads one image; resolves exactly once with true (loaded) or false (error/timeout). */
export const loadImage: ImageLoader = (url, timeoutMs) =>
    new Promise(resolve => {
        const img = new Image();
        let settled = false;
        const settle = (ok: boolean) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            img.onload = img.onerror = null;
            resolve(ok);
        };
        const timer = setTimeout(() => settle(false), timeoutMs);
        img.onload = () => settle(true);
        img.onerror = () => settle(false);
        img.src = url;
    });

/**
 * Preloads `urls` in order with bounded concurrency. Never rejects.
 * Each URL reports progress exactly once, so `done` never exceeds `total`.
 */
export async function preloadInOrder(
    urls: readonly string[],
    { concurrency = 4, timeoutMs = 5000, onProgress }: PreloadOptions = {},
    loader: ImageLoader = loadImage,
): Promise<void> {
    const total = urls.length;
    let next = 0;
    let done = 0;

    const worker = async () => {
        while (next < total) {
            const url = urls[next++];
            const ok = await loader(url, timeoutMs);
            done++;
            onProgress?.({ url, ok, done, total });
        }
    };

    await Promise.all(Array.from({ length: Math.min(concurrency, total) }, worker));
}
