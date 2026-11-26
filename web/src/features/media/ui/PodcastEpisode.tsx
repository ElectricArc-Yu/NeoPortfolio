import React from 'react';
import { Calendar, Lock } from 'lucide-react';
import type { PodcastEpisode as PodcastEpisodeData } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { formatDate } from '@/shared/lib/formatters';
import { isFutureDate } from '../model/dates';
import styles from '../Media.module.css';

interface PodcastEpisodeProps {
    episode: PodcastEpisodeData;
}

const PodcastEpisode: React.FC<PodcastEpisodeProps> = ({ episode }) => {
    const { l, t, language } = useLocalized();
    const isScheduled = isFutureDate(episode.scheduledDate);

    return (
        <div className={`${styles.podcastEpisodeItem} ${isScheduled ? styles.unreleasedGlow : styles.publishedGlow}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className={styles.podcastEpisodeNumber}>
                    {isScheduled && <Lock size={10} className={styles.lockIcon} />}
                    {episode.episodeNumber}
                </span>
                <span className={styles.podcastEpisodeTitle}>{l(episode.titles)}</span>
            </div>
            {isScheduled && episode.scheduledDate && (
                <span className={styles.podcastScheduled}>
                    <Calendar size={10} />
                    {t('Scheduled')} {formatDate(episode.scheduledDate, language)}
                </span>
            )}
        </div>
    );
};

export default PodcastEpisode;
