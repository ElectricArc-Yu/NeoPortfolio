import React from 'react';
import { Clock, ExternalLink, Globe, List, PlayCircle } from 'lucide-react';
import type { MediaItem } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { getAssetPath } from '@/shared/lib/assetPath';
import { formatUnit } from '@/shared/lib/formatters';
import { getDomain } from '../model/dates';
import Badge from './Badge';
import styles from '../Media.module.css';

interface MediaItemCardProps {
    item: MediaItem;
}

const MediaItemCard: React.FC<MediaItemCardProps> = ({ item }) => {
    const { l, t, language } = useLocalized();
    const title = l(item.titles);

    return (
        <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.mediaCard} ${styles.publishedGlow}`}
        >
            <div className={styles.thumbnailWrapper}>
                {item.thumbnail && (
                    <img src={getAssetPath(item.thumbnail)} alt={title} className={styles.thumbnail} />
                )}
                <div className={styles.playOverlay}>
                    <PlayCircle size={40} />
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.cardHeader}>
                    <h3 className={styles.mediaTitle}>{title}</h3>
                    <div className={styles.badges}>
                        <span className={`${styles.badge} ${styles.carrierBadge}`}>{item.carrier}</span>
                        {item.languages.map((lang, idx) => <Badge key={`misc-lang-${idx}`} label={lang} />)}
                    </div>
                </div>

                <p className={styles.description}>{l(item.descriptions)}</p>

                <div className={styles.footer}>
                    <div className={styles.metaInfo}>
                        <div className={styles.metaItem}>
                            <Globe size={14} />
                            <span>{item.date}</span>
                        </div>
                        <div className={styles.metaItem}>
                            {item.isCollection ? <List size={14} /> : <Clock size={14} />}
                            <span>
                                {item.isCollection
                                    ? formatUnit(item.episodesCount || 0, 'Episodes', language, t)
                                    : item.duration}
                            </span>
                        </div>
                    </div>
                    <div className={styles.viewAction}>
                        <span>
                            {t('View Now')}
                            {` (${getDomain(item.url)})`}
                        </span>
                        <ExternalLink size={14} />
                    </div>
                </div>
            </div>
        </a>
    );
};

export default MediaItemCard;
