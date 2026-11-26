import { useEffect } from 'react';

/** Sets document.title and the favicon. Pure side-effect hook, renders nothing. */
export function useDocumentMeta(title: string, favicon?: string) {
    useEffect(() => {
        document.title = title;
    }, [title]);

    useEffect(() => {
        if (!favicon) return;
        const link = document.querySelector<HTMLLinkElement>("link[rel*='icon']");
        if (link) link.href = favicon;
    }, [favicon]);
}
