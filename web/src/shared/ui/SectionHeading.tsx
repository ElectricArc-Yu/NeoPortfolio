import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './SectionHeading.module.css';

export type Hue = 1 | 2 | 3 | 4 | 5 | 6;

interface SectionHeadingProps {
    /** Localized heading text. */
    title: string;
    /** Italic Latin label in the display face. In English it replaces the title, so nothing is said twice. */
    latin?: string;
    hue?: Hue;
    level?: 1 | 2;
    /** Optional line under the heading. */
    subtitle?: string;
    className?: string;
}

/**
 * Coloured italic Latin label with a short gradient rule; in Chinese and Japanese the
 * localized title sits under it. The house style for page and section headings.
 */
const SectionHeading: React.FC<SectionHeadingProps> = ({ title, latin, hue = 1, level = 2, subtitle, className }) => {
    const { language } = useLanguage();
    const Tag = level === 1 ? 'h1' : 'h2';
    const latinOnly = !!latin && language === 'EN';

    return (
        <div
            className={`${styles.heading} ${level === 1 ? styles.page : ''} ${className ?? ''}`}
            style={{ '--heading-hue': `var(--hue-${hue})` } as React.CSSProperties}
        >
            {latinOnly ? (
                <Tag className={styles.latin}>{latin}</Tag>
            ) : (
                <>
                    {latin && <span className={styles.latin} aria-hidden="true">{latin}</span>}
                    <Tag className={styles.title}>{title}</Tag>
                </>
            )}
            <span className={styles.rule} aria-hidden="true" />
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    );
};

export default SectionHeading;
