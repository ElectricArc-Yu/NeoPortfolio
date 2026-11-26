import React from 'react';
import { Calendar, Clock, FileText, Lock, Video } from 'lucide-react';
import type { MediaEpisode } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { formatDate } from '@/shared/lib/formatters';
import { getEpisodeKinds, getEpisodeStatus } from '../model/episodes';
import PlatformLinks from './PlatformLinks';
import styles from '../Media.module.css';

interface VideoEpisodeProps {
    episode: MediaEpisode;
}

const VideoEpisode: React.FC<VideoEpisodeProps> = ({ episode }) => {
    const { l, t, language } = useLocalized();
    const { isScheduled, isUnreleased } = getEpisodeStatus(episode);
    const kinds = getEpisodeKinds(episode);
    const hasVideo = kinds.includes('video');
    const hasArticle = kinds.includes('article');
    const description = l(episode.descriptions);

    let meta: React.ReactNode;
    if (isScheduled && episode.scheduledDate) {
        meta = (
            <span className={styles.scheduledDate}>
                <Calendar size={12} />
                {t('Scheduled')} {formatDate(episode.scheduledDate, language)}
            </span>
        );
    } else if (!isUnreleased) {
        meta = (
            <>
                <span className={styles.episodeDate}>
                    <Clock size={12} /> {episode.date}
                </span>
                {episode.duration && (
                    <span className={styles.episodeDuration}>
                        <Clock size={12} style={{ opacity: 0 }} /> {episode.duration}
                    </span>
                )}
            </>
        );
    } else {
        meta = (
            <span className={styles.scheduledDate}>
                <Lock size={12} />
                {t('Soon')}
            </span>
        );
    }

    return (
        <div className={`${styles.episodeCard} ${isUnreleased ? styles.unreleasedGlow : styles.publishedGlow}`}>
            <div className={styles.episodeHeaderArea}>
                <div className={styles.episodeNumber}>
                    {isUnreleased && <Lock size={12} className={styles.lockIcon} />}
                    {episode.episodeNumber}
                </div>
                {(hasVideo || hasArticle) && (
                    <div className={styles.episodeIcons}>
                        {hasVideo && <Video size={24} className={styles.headerIcon} />}
                        {hasArticle && <FileText size={24} className={styles.headerIcon} />}
                    </div>
                )}
            </div>

            <div className={styles.episodeContent}>
                <h4 className={styles.episodeTitle}>{l(episode.titles)}</h4>

                {description && <p className={styles.episodeDescription}>{description}</p>}

                <div className={styles.episodeMetaUnder}>{meta}</div>
            </div>

            <div className={styles.episodeActions}>
                {isUnreleased ? (
                    <span className={styles.comingSoon}>{t('Stay Tuned')}</span>
                ) : (
                    <PlatformLinks links={episode.links} />
                )}
            </div>
        </div>
    );
};

export default VideoEpisode;
