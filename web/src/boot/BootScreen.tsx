import React from 'react';
import { motion } from 'framer-motion';
import { site } from '@/config/site';
import type { BootState } from './useBootSequence';
import styles from './BootScreen.module.css';

/** Presentational boot overlay. All state comes from `useBootSequence`. */
const BootScreen: React.FC<Pick<BootState, 'progress' | 'status' | 'logs'>> = ({ progress, status, logs }) => (
    <motion.div
        className={styles.overlay}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
    >
        <div className={styles.gridPattern} />
        <div className={`${styles.glowOrb} ${styles.glowOrb1}`} />
        <div className={`${styles.glowOrb} ${styles.glowOrb2}`} />
        <div className={`${styles.glowOrb} ${styles.glowOrb3}`} />

        <div className={styles.content}>
            <motion.h1
                className={`${styles.title} ${progress === 100 ? styles.readyGlow : ''}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
            >
                {site.loader.displayName}
            </motion.h1>

            <div className={styles.progressContainer}>
                <motion.div className={styles.progressBar} initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
            </div>

            <div className={styles.statusRow}>
                <span>{status}</span>
                <span className={styles.percentage}>{progress}%</span>
            </div>

            <div className={styles.logArea}>
                {logs.map((log, i) => (
                    <motion.div
                        key={`${log}-${i}`}
                        className={styles.logLine}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        {`> ${log}`}
                    </motion.div>
                ))}
            </div>
        </div>
    </motion.div>
);

export default BootScreen;
