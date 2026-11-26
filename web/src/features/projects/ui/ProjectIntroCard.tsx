import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/shared/lib/variants';
import styles from '../ProjectDetail.module.css';

interface ProjectIntroCardProps {
    heading: string;
    lines: string[];
}

/** Introduction text, one paragraph per line; blank lines become larger gaps. */
const ProjectIntroCard: React.FC<ProjectIntroCardProps> = ({ heading, lines }) => (
    <motion.div className={styles.card} variants={fadeInUp}>
        <h3>{heading}</h3>
        <div className={styles.introduceText}>
            {lines.map((line, i) => (
                <p key={i} style={{ marginBottom: line.trim() ? '0.5rem' : '1rem' }}>{line}</p>
            ))}
        </div>
    </motion.div>
);

export default ProjectIntroCard;
