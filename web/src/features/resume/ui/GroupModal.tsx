import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Project } from '@/content';
import { getAssetPath } from '@/shared/lib/assetPath';
import type { GroupModalView } from '../model/useResumeView';
import { modalMotion } from './modalMotion';
import styles from '../Resume.module.css';

interface GroupModalProps {
    group: GroupModalView;
    onClose: () => void;
    onSelect: (project: Project) => void;
}

/** Lists the sub-projects of a collection. */
const GroupModal: React.FC<GroupModalProps> = ({ group, onClose, onSelect }) => (
    <div className={styles.modalOverlay} onClick={onClose}>
        <motion.div className={styles.modalContent} onClick={e => e.stopPropagation()} {...modalMotion}>
            <header className={styles.modalHeader}>
                <div className={styles.modalTitleArea}>
                    <h3>{group.title}</h3>
                    <p className={styles.modalSubtitle}>{group.description}</p>
                </div>
                <button onClick={onClose} className={styles.closeButton}><X size={20} /></button>
            </header>
            <div className={styles.projectGrid}>
                {group.projects.map(({ project, title, shortDescription }) => (
                    <div key={project.id} className={styles.modalProjectCard} onClick={() => onSelect(project)}>
                        <div className={styles.modalThumbnailWrapper}><img src={getAssetPath(project.thumbnail)} alt="" /></div>
                        <div className={styles.modalProjectInfo}>
                            <h4>{title}</h4>
                            <p>{shortDescription}</p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    </div>
);

export default GroupModal;
