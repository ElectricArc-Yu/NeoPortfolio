import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/shared/lib/variants';
import styles from '../Resume.module.css';

interface ResumeSectionProps {
    /** Rendered as the section's h2; omit to render a custom heading inside children. */
    title?: React.ReactNode;
    children: React.ReactNode;
}

/** Animated page section with the standard heading. */
const ResumeSection: React.FC<ResumeSectionProps> = ({ title, children }) => (
    <motion.section className={styles.section} variants={fadeInUp} initial="hidden" animate="visible">
        {title !== undefined && <h2 className={styles.sectionTitle}>{title}</h2>}
        {children}
    </motion.section>
);

export default ResumeSection;
