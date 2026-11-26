import { describe, it, expect, vi } from 'vitest';
import { preloadInOrder, type PreloadEvent } from '@/boot/preloadQueue';

const deferredLoader = () => {
    const pending = new Map<string, (ok: boolean) => void>();
    const started: string[] = [];
    const loader = (url: string) => new Promise<boolean>(resolve => {
        started.push(url);
        pending.set(url, resolve);
    });
    return { loader, started, finish: (url: string, ok = true) => pending.get(url)!(ok) };
};

const flush = () => new Promise(resolve => setTimeout(resolve, 0));

describe('preloadInOrder', () => {
    it('starts images in manifest order, never more than `concurrency` at once', async () => {
        const { loader, started, finish } = deferredLoader();
        const done = preloadInOrder(['a', 'b', 'c', 'd'], { concurrency: 2 }, loader);

        await flush();
        expect(started).toEqual(['a', 'b']);

        finish('a');
        await flush();
        expect(started).toEqual(['a', 'b', 'c']);

        finish('b'); finish('c');
        await flush();
        finish('d');
        await done;
        expect(started).toEqual(['a', 'b', 'c', 'd']);
    });

    it('reports each url exactly once and never exceeds 100%', async () => {
        const events: PreloadEvent[] = [];
        const loader = vi.fn(async (url: string) => url !== 'bad');
        await preloadInOrder(['a', 'bad', 'c'], { concurrency: 3, onProgress: e => events.push(e) }, loader);

        expect(events.map(e => e.url).sort()).toEqual(['a', 'bad', 'c']);
        expect(events.map(e => e.done)).toEqual([1, 2, 3]);
        expect(events.every(e => e.done <= e.total)).toBe(true);
        expect(events.find(e => e.url === 'bad')?.ok).toBe(false);
    });

    it('resolves immediately for an empty manifest', async () => {
        const onProgress = vi.fn();
        await preloadInOrder([], { onProgress });
        expect(onProgress).not.toHaveBeenCalled();
    });
});
