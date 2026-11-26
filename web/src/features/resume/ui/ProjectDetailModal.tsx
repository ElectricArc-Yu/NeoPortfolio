import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import MediaGallery from '@/shared/ui/MediaGallery';
import type { ProjectDetailView } from '../model/useResumeView';
import { modalMotion } from './modalMotion';
import styles from '../Resume.module.css';

interface ProjectDetailModalProps {
    project: ProjectDetailView;
    onClose: () => void;
    /** Called when navigating to the full project page. */
    onNavigate: () => void;
}

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose, onNavigate }) => (
    <div className={styles.modalOverlay} onClick={onClose}>
        <motion.div className={`${styles.modalContent} ${styles.detailModal}`} onClick={e => e.stopPropagation()} {...modalMotion}>
            <header className={styles.modalHeader}>
                <h3>{project.title}</h3>
                <div className={styles.modalActions}>
                    <Link to={`/project/${project.id}`} className={styles.externalLink} onClick={onNavigate}><ExternalLink size={18} /></Link>
                    <button onClick={onClose} className={styles.closeButton}><X size={20} /></button>
                </div>
            </header>
            <div className={styles.detailScrollArea}>
                <MediaGallery images={project.images} video={project.video} />
                <div className={styles.detailMarkdown}><ReactMarkdown rehypePlugins={[rehypeRaw]}>{project.description}</ReactMarkdown></div>
            </div>
        </motion.div>
    </div>
);

export default ProjectDetailModal;
