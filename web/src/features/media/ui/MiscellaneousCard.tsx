import React from 'react';
import { List } from 'lucide-react';
import type { MediaItem } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { formatUnit } from '@/shared/lib/formatters';
import CollapsibleCard from './CollapsibleCard';
import MediaItemCard from './MediaItemCard';
import styles from '../Media.module.css';

interface MiscellaneousCardProps {
    items: MediaItem[];
    expanded: boolean;
    onToggle: () => void;
}

const ICON_STYLE: React.CSSProperties = { background: 'linear-gradient(135deg, var(--accent-color), #008085)' };

const MiscellaneousCard: React.FC<MiscellaneousCardProps> = ({ items, expanded, onToggle }) => {
    const { t, language } = useLocalized();

    return (
        <CollapsibleCard
            toneClassName={styles.cyanSeries}
            expanded={expanded}
            onToggle={onToggle}
            icon={<List size={24} />}
            iconClassName={styles.videoIcon}
            iconStyle={ICON_STYLE}
            title={t('Miscellaneous')}
            collapsedDescription={t('Miscellaneous Description')}
            expandedDescription={t('Miscellaneous Content')}
            badges={<span className={styles.badge}>{formatUnit(items.length, 'Items', language, t)}</span>}
        >
            <div className={styles.mediaList}>
                {items.map(item => <MediaItemCard key={item.id} item={item} />)}
            </div>
        </CollapsibleCard>
    );
};

export default MiscellaneousCard;
