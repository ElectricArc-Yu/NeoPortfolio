import { useEffect, useState } from 'react';
import { getAssetPath } from '@/shared/lib/assetPath';

type RemoteText =
    | { status: 'loading' }
    | { status: 'ready'; text: string }
    | { status: 'error'; error: string };

type Settled = { src: string; result: RemoteText };

/** Fetches a text asset (e.g. a source file under /public). */
export function useRemoteText(src: string): RemoteText {
    const [settled, setSettled] = useState<Settled | null>(null);

    useEffect(() => {
        let cancelled = false;
        const url = getAssetPath(src);
        const finish = (result: RemoteText) => { if (!cancelled) setSettled({ src, result }); };

        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error(`Failed to load ${url}: ${res.status} ${res.statusText}`);
                return res.text();
            })
            .then(text => finish({ status: 'ready', text }))
            .catch((err: unknown) => finish({ status: 'error', error: err instanceof Error ? err.message : String(err) }));

        return () => { cancelled = true; };
    }, [src]);

    // A result for a previous `src` means the current one is still loading.
    return settled?.src === src ? settled.result : { status: 'loading' };
}
