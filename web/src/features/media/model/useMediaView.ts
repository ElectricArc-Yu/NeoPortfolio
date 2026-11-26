import { useCallback, useState } from 'react';

/** Expand/collapse state of the media page: one flag per series plus the Miscellaneous card. */
export function useMediaView() {
    const [expandedSeries, setExpandedSeries] = useState<string[]>([]);
    const [showMiscellaneous, setShowMiscellaneous] = useState(false);

    const toggleSeries = useCallback((seriesId: string) => {
        setExpandedSeries(prev =>
            prev.includes(seriesId) ? prev.filter(id => id !== seriesId) : [...prev, seriesId],
        );
    }, []);

    const isSeriesExpanded = useCallback((seriesId: string) => expandedSeries.includes(seriesId), [expandedSeries]);

    const toggleMiscellaneous = useCallback(() => setShowMiscellaneous(prev => !prev), []);

    return { isSeriesExpanded, toggleSeries, showMiscellaneous, toggleMiscellaneous };
}
