import React from 'react';
import { motion } from 'framer-motion';
import styles from '../Documents.module.css';

interface DocSectionProps {
    className: string;
    /** Section heading (icon + text); omitted when falsy. */
    heading: React.ReactNode | null;
    headingClassName?: string;
    /** Rendered above the heading (e.g. the publisher filter). */
    leading?: React.ReactNode;
    children: React.ReactNode;
}

/** Animated page section with an optional heading. */
const DocSection: React.FC<DocSectionProps> = ({ className, heading, headingClassName, leading, children }) => (
    <motion.section
        className={className}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
    >
        {leading}
        {heading && (
            <h2 className={headingClassName ? `${styles.sectionTitle} ${headingClassName}` : styles.sectionTitle}>
                {heading}
            </h2>
        )}
        {children}
    </motion.section>
);

export default DocSection;
