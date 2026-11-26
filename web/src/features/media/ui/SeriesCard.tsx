import React from 'react';
import { Mic, Video } from 'lucide-react';
import type { MediaSeries } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { formatUnit } from '@/shared/lib/formatters';
import { getSeriesEpisodeCount, isVideoSeries } from '../model/episodes';
import Badge from './Badge';
import CollapsibleCard from './CollapsibleCard';
import PlatformLinks from './PlatformLinks';
import PodcastEpisode from './PodcastEpisode';
import VideoEpisode from './VideoEpisode';
import styles from '../Media.module.css';

interface SeriesCardProps {
    series: MediaSeries;
    expanded: boolean;
    onToggle: (seriesId: string) => void;
}

const SeriesCard: React.FC<SeriesCardProps> = ({ series, expanded, onToggle }) => {
    const { l, t, language } = useLocalized();
    const isVideo = isVideoSeries(series);
    const description = l(series.descriptions);

    const badges = (
        <>
            {!expanded && (
                series.seriesBadges
                    ? series.seriesBadges.map((badge, idx) => <Badge key={`type-${idx}`} label={badge} isType />)
                    : <Badge key="type-default" label={isVideo ? 'Video' : 'Podcast'} isType />
            )}
            {series.languages.map((lang, idx) => <Badge key={`lang-${idx}`} label={lang} />)}
            <span className={styles.badge}>
                {formatUnit(getSeriesEpisodeCount(series), 'Episodes', language, t)}
            </span>
        </>
    );

    return (
        <CollapsibleCard
            toneClassName={styles.goldSeries}
            expanded={expanded}
            onToggle={() => onToggle(series.id)}
            icon={isVideo ? <Video size={24} /> : <Mic size={24} />}
            iconClassName={isVideo ? styles.videoIcon : styles.podcastIcon}
            title={l(series.seriesNames)}
            collapsedDescription={description}
            expandedDescription={description}
            badges={badges}
        >
            {!isVideo && series.mainLinks && series.mainLinks.length > 0 && (
                <div className={styles.mainLinksSection}>
                    <span className={styles.mainLinksLabel}>{t('Listen on')}:</span>
                    <PlatformLinks links={series.mainLinks} />
                </div>
            )}

            <div className={styles.episodesList}>
                {isVideo ? (
                    series.episodes?.map(ep => <VideoEpisode key={ep.id} episode={ep} />)
                ) : (
                    <div className={styles.podcastEpisodesList}>
                        {series.podcastEpisodes?.map(ep => <PodcastEpisode key={ep.id} episode={ep} />)}
                    </div>
                )}
            </div>
        </CollapsibleCard>
    );
};

export default SeriesCard;
