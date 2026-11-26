import { useCallback, useMemo, useState } from 'react';
import type { GDDType, PublicDoc, Publisher } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { usePreview } from '@/shared/hooks/usePreview';
import { openExternal } from '../lib/openExternal';
import { buildSections, filterByPublisher, getDocOpenAction } from './documents';

/** Returns a new Set with `value` added or removed. */
function toggled<T>(set: Set<T>, value: T): Set<T> {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
}

function useToggleSet<T>() {
    const [values, setValues] = useState<Set<T>>(() => new Set());
    const toggle = useCallback((value: T) => setValues(prev => toggled(prev, value)), []);
    const has = useCallback((value: T) => values.has(value), [values]);
    return { has, toggle };
}

/**
 * All state of the Documents page: publisher filter, expanded abstracts and GDD groups,
 * PDF preview, and the sorted/grouped sections derived from them.
 */
export function useDocumentsView(docs: PublicDoc[]) {
    const { l } = useLocalized();
    const [selectedPublisher, setSelectedPublisher] = useState<Publisher | null>(null);
    const abstracts = useToggleSet<string>();
    const categories = useToggleSet<GDDType>();
    const { item: preview, open: openPreview, close: closePreview } = usePreview<{ url: string; title: string }>();

    const sections = useMemo(
        () => buildSections(filterByPublisher(docs, selectedPublisher)),
        [docs, selectedPublisher],
    );

    const openDoc = useCallback((doc: PublicDoc) => {
        const action = getDocOpenAction(doc);
        if (action?.kind === 'external') openExternal(action.url);
        else if (action?.kind === 'pdf') openPreview({ url: action.url, title: l(doc.titles) || '' });
    }, [l, openPreview]);

    return {
        ...sections,
        selectedPublisher,
        setSelectedPublisher,
        isAbstractExpanded: abstracts.has,
        toggleAbstract: abstracts.toggle,
        isCategoryExpanded: categories.has,
        toggleCategory: categories.toggle,
        openDoc,
        openUrl: openExternal,
        preview,
        closePreview,
    };
}
