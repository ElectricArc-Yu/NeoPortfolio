import React from 'react';
import { ChevronDown, X } from 'lucide-react';
import styles from '../Media.module.css';

interface CollapsibleCardProps {
    /** Colour variant class, e.g. `styles.goldSeries`. */
    toneClassName: string;
    expanded: boolean;
    onToggle: () => void;
    icon: React.ReactNode;
    iconClassName: string;
    iconStyle?: React.CSSProperties;
    title: React.ReactNode;
    /** Shown under the title while collapsed. */
    collapsedDescription: React.ReactNode;
    /** Shown at the top of the body while expanded. */
    expandedDescription: React.ReactNode;
    badges: React.ReactNode;
    children: React.ReactNode;
}

/** Shared shell of a series card: sticky clickable header + expandable body. */
const CollapsibleCard: React.FC<CollapsibleCardProps> = ({
    toneClassName,
    expanded,
    onToggle,
    icon,
    iconClassName,
    iconStyle,
    title,
    collapsedDescription,
    expandedDescription,
    badges,
    children,
}) => (
    <div className={`${styles.seriesCard} ${toneClassName} ${expanded ? styles.expanded : ''}`}>
        <div className={`${styles.seriesHeader} ${expanded ? styles.sticky : ''}`} onClick={onToggle}>
            <div className={styles.seriesInfo}>
                <div className={`${styles.seriesIcon} ${iconClassName}`} style={iconStyle}>
                    {icon}
                </div>
                <div className={styles.seriesTitles}>
                    <h2 className={styles.seriesName}>{title}</h2>
                    {!expanded && <p className={styles.seriesDescription}>{collapsedDescription}</p>}
                </div>
            </div>
            <div className={styles.seriesMetaHeader}>
                <div className={styles.seriesBadges}>{badges}</div>
                <div className={styles.expandIcon}>{expanded ? <X size={18} /> : <ChevronDown size={18} />}</div>
            </div>
        </div>

        {expanded && (
            <div className={styles.seriesContent}>
                <p className={styles.expandedDescription}>{expandedDescription}</p>
                <div className={styles.contentSeparator} />
                {children}
            </div>
        )}
    </div>
);

export default CollapsibleCard;
