import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { PlatformLink } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { parseStyledLabel } from '../model/labels';
import { getPlatformLabelKey } from '../model/episodes';
import { linkToneClass } from './toneClasses';
import styles from '../Media.module.css';

interface PlatformLinksProps {
    links: PlatformLink[];
}

const PlatformLinks: React.FC<PlatformLinksProps> = ({ links }) => {
    const { l, t } = useLocalized();

    return (
        <div className={styles.platformLinks}>
            {links.map((link, idx) => {
                const labelKey = getPlatformLabelKey(link.platform);
                const label = l(link.labels) || (labelKey && t(labelKey)) || link.platform;
                const { text, tone } = parseStyledLabel(label);

                return (
                    <a
                        key={idx}
                        href={l(link.urls)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.platformLink} ${tone ? linkToneClass[tone] : ''}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <span>{text}</span>
                        <ExternalLink size={12} />
                    </a>
                );
            })}
        </div>
    );
};

export default PlatformLinks;
