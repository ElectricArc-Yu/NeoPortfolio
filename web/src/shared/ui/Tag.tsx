import React from 'react';
import styles from './Tag.module.css';

interface TagProps {
    children: React.ReactNode;
    /** `accent` tints the tag with the surrounding `--tag-hue` (defaults to sky); `neutral` stays ink. */
    tone?: 'neutral' | 'accent';
    className?: string;
}

/** The one tag style used across the site: a small outlined pill. */
const Tag: React.FC<TagProps> = ({ children, tone = 'neutral', className }) => (
    <span className={`${styles.tag} ${tone === 'accent' ? styles.accent : ''} ${className ?? ''}`}>{children}</span>
);

export default Tag;
