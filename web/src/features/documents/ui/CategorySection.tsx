import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { GDDType } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { GDD_TYPE_TEXT_KEYS } from '../model/documents';
import GddTypeIcon from './GddTypeIcon';
import styles from '../Documents.module.css';

interface CategorySectionProps {
    type: GDDType;
    count: number;
    expanded: boolean;
    onToggle: (type: GDDType) => void;
    children: React.ReactNode;
}

/** Collapsible GDD type group: header with icon/title/count, animated card grid. */
const CategorySection: React.FC<CategorySectionProps> = ({ type, count, expanded, onToggle, children }) => {
    const { t } = useLocalized();
    const keys = GDD_TYPE_TEXT_KEYS[type];

    return (
        <div className={`${styles.gddTypeGroup} ${expanded ? styles.expanded : ''}`}>
            <div className={styles.gddTypeHeader} onClick={() => onToggle(type)}>
                <div className={styles.gddTypeIcon}>
                    <GddTypeIcon type={type} />
                </div>
                <div className={styles.gddTypeInfo}>
                    <h3 className={styles.gddTypeTitle}>{t(keys.title)}</h3>
                    <p className={styles.gddTypeDesc}>{t(keys.description)}</p>
                </div>
                <div className={styles.gddTypeCount}>{count}</div>
                <div className={styles.expandIndicator}>
                    {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
            </div>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        className={styles.gddTypeCards}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className={styles.gddGrid}>{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CategorySection;
