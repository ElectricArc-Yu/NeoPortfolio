import React from 'react';
import { mediaItems, mediaSeries } from '@/content';
import { usePageText } from '@/i18n/useLocalized';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import { useMediaView } from './model/useMediaView';
import MiscellaneousCard from './ui/MiscellaneousCard';
import SeriesCard from './ui/SeriesCard';
import styles from './Media.module.css';

const Media: React.FC = () => {
    const { title, subtitle } = usePageText('media');
    const { isSeriesExpanded, toggleSeries, showMiscellaneous, toggleMiscellaneous } = useMediaView();

    return (
        <PageTransition className={styles.container}>
            <PageHeader title={title} subtitle={subtitle} latin="Media" hue={2} />

            <div className={styles.seriesList}>
                {mediaSeries.map(series => (
                    <SeriesCard
                        key={series.id}
                        series={series}
                        expanded={isSeriesExpanded(series.id)}
                        onToggle={toggleSeries}
                    />
                ))}

                {mediaItems && mediaItems.length > 0 && (
                    <MiscellaneousCard items={mediaItems} expanded={showMiscellaneous} onToggle={toggleMiscellaneous} />
                )}
            </div>
        </PageTransition>
    );
};

export default Media;
