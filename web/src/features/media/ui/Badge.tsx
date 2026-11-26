import React from 'react';
import { useLocalized } from '@/i18n/useLocalized';
import { isTranslatableBadge, parseStyledLabel } from '../model/labels';
import { badgeToneClass } from './toneClasses';
import styles from '../Media.module.css';

interface BadgeProps {
    /** Raw badge text; may carry a `%X%` tone prefix. */
    label: string;
    /** Type badges get the `typeBadge` style when no tone is given. */
    isType?: boolean;
}

const Badge: React.FC<BadgeProps> = ({ label, isType = false }) => {
    const { t } = useLocalized();
    const { text, tone } = parseStyledLabel(label);

    let className = styles.badge;
    if (tone) className = `${styles.badge} ${badgeToneClass[tone]}`;
    else if (isType) className = `${styles.badge} ${styles.typeBadge}`;

    return <span className={className}>{isTranslatableBadge(text) ? t(text) : text}</span>;
};

export default Badge;
