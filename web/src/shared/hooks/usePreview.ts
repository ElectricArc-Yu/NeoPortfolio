import { useCallback, useState } from 'react';

/**
 * Open/close state for a single preview modal.
 *
 *   const pdf = usePreview<{ url: string; title: string }>();
 *   pdf.open({ url, title });   {pdf.item && <PdfModal {...pdf.item} onClose={pdf.close} />}
 */
export function usePreview<T>() {
    const [item, setItem] = useState<T | null>(null);
    const open = useCallback((next: T) => setItem(next), []);
    const close = useCallback(() => setItem(null), []);
    return { item, open, close };
}
