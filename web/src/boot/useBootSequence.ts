import { useEffect, useState } from 'react';
import { buildAssetManifest } from './assetManifest';
import { preloadInOrder } from './preloadQueue';

export type BootPhase = 'loading' | 'ready' | 'done';

export interface BootState {
    phase: BootPhase;
    progress: number;
    status: string;
    logs: string[];
}

const MIN_LOADING_MS = 2000;
const MAX_LOADING_MS = 8000;
const READY_HOLD_MS = 300;
const MAX_LOGS = 5;

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const fileName = (url: string) => url.split('/').pop() || 'asset';

/**
 * Boot state machine: loading → ready → done.
 * Preloads the asset manifest in order; finishes no sooner than MIN and no later than MAX.
 */
export function useBootSequence(): BootState {
    const [state, setState] = useState<BootState>({
        phase: 'loading', progress: 0, status: 'Initializing...', logs: [],
    });

    useEffect(() => {
        let cancelled = false;
        const update = (patch: Partial<BootState> & { log?: string }) => {
            if (cancelled) return;
            setState(prev => ({
                ...prev,
                ...patch,
                logs: patch.log ? [patch.log, ...prev.logs].slice(0, MAX_LOGS) : prev.logs,
            }));
        };

        const urls = buildAssetManifest();
        update({ status: 'Fetching Assets...', log: `Identifying ${urls.length} assets...` });

        const preload = preloadInOrder(urls, {
            onProgress: ({ url, ok, done, total }) => update({
                progress: Math.floor((done / total) * 100),
                status: `Loading: ${fileName(url)}`,
                log: `${ok ? '✓' : '○'} ${fileName(url)}`,
            }),
        });

        const timedOut = wait(MAX_LOADING_MS).then(() => 'timeout' as const);

        (async () => {
            const [result] = await Promise.all([Promise.race([preload, timedOut]), wait(MIN_LOADING_MS)]);
            update({
                phase: 'ready', progress: 100, status: 'Ready',
                log: result === 'timeout' ? 'Loading timeout - completing...' : 'System ready',
            });
            await wait(READY_HOLD_MS);
            update({ phase: 'done' });
        })();

        return () => { cancelled = true; };
    }, []);

    return state;
}
