import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/shared/lib/variants';
import type { QuickLinkView } from '../model/projectSelectors';
import styles from '../ProjectDetail.module.css';

interface QuickLinksProps {
    heading: string;
    links: QuickLinkView[];
    onLinkClick: (e: React.MouseEvent, link: QuickLinkView) => void;
}

const QuickLinks: React.FC<QuickLinksProps> = ({ heading, links, onLinkClick }) => (
    <motion.div className={styles.card} variants={fadeInUp}>
        <h3>{heading}</h3>
        <div className={styles.quickLinks}>
            {links.map(link => !link.url ? (
                <span key={link.key} className={`${styles.quickLinkItem} ${styles.quickLinkDisabled}`} aria-disabled="true">
                    <span className={styles.linkLabel}>{link.label}</span>
                    <span className={styles.linkType}>{link.type}</span>
                </span>
            ) : (
                <a
                    key={link.key}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.quickLinkItem}
                    onClick={(e) => onLinkClick(e, link)}
                >
                    <span className={styles.linkLabel}>{link.label}</span>
                    <span className={styles.linkType}>{link.type}</span>
                </a>
            ))}
        </div>
    </motion.div>
);

export default QuickLinks;
