import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PublicDoc, Publisher } from '@/content';
import { countByPublisher, getActivePublishers, getPublisherAbbr } from '../model/publishers';
import styles from './BadgeWall.module.css';

interface BadgeWallProps {
    docs: PublicDoc[];
    selectedPublisher: Publisher | null;
    onSelectPublisher: (publisher: Publisher | null) => void;
}

const BadgeWall: React.FC<BadgeWallProps> = ({ docs, selectedPublisher, onSelectPublisher }) => {
    const counts = useMemo(() => countByPublisher(docs), [docs]);
    const activePublishers = useMemo(() => getActivePublishers(counts), [counts]);

    const handleToggle = (publisher: Publisher) => {
        onSelectPublisher(selectedPublisher === publisher ? null : publisher);
    };

    return (
        <div className={styles.row}>
            <AnimatePresence mode="popLayout">
                {activePublishers.map((publisher) => {
                    const isSelected = selectedPublisher === publisher;
                    return (
                        <motion.button
                            key={publisher}
                            className={`${styles.chip} ${isSelected ? styles.chipSelected : ''}`}
                            data-publisher={publisher}
                            onClick={() => handleToggle(publisher)}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className={styles.chipAbbr}>{getPublisherAbbr(publisher)}</span>
                            <span className={`${styles.chipCount} ${isSelected ? styles.chipCountActive : ''}`}>
                                {counts[publisher] || 0}
                            </span>
                        </motion.button>
                    );
                })}
            </AnimatePresence>
        </div>
    );
};

export default BadgeWall;
