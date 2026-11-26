import React from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLocalized } from '@/i18n/useLocalized';
import { usePreview } from '@/shared/hooks/usePreview';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import { fadeInUp, staggerContainer } from '@/shared/lib/variants';
import PageTransition from '@/shared/ui/PageTransition';
import MediaGallery from '@/shared/ui/MediaGallery';
import BackToTop from '@/shared/ui/BackToTop';
import PdfModal from '@/shared/ui/PdfModal';
import CodeModal from '@/shared/ui/CodeModal';
import ImageModal from '@/shared/ui/ImageModal';
import { useProjectDetail } from './model/useProjectDetail';
import { classifyLink, type QuickLinkView } from './model/projectSelectors';
import ProjectMarkdown from './ui/ProjectMarkdown';
import ProjectInfoCard from './ui/ProjectInfoCard';
import ProjectIntroCard from './ui/ProjectIntroCard';
import QuickLinks from './ui/QuickLinks';
import ProjectCard from './ui/ProjectCard';
import type { Hue } from '@/shared/ui/SectionHeading';
import styles from './ProjectDetail.module.css';

type FilePreview = { url: string; title: string };

const ProjectDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t } = useLocalized();
    const view = useProjectDetail(id);
    usePageTitle(view?.title);

    const pdf = usePreview<FilePreview>();
    const code = usePreview<FilePreview>();
    const image = usePreview<string>();

    const handleLinkClick = (e: React.MouseEvent, link: QuickLinkView) => {
        const action = classifyLink(link.url, link.type);
        if (action === 'external') return;
        e.preventDefault();
        (action === 'pdf' ? pdf : code).open({ url: link.url, title: link.label });
    };

    if (!view) {
        return <Navigate to="/" replace />;
    }

    return (
        <PageTransition className={styles.container}>
            <motion.header
                className={styles.header}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <button onClick={() => navigate(-1)} className={styles.backButton}>
                    ← {t('Back to List')}
                </button>
                <div className={styles.titleContainer}>
                    <h1 className={styles.title}>{view.title}</h1>
                </div>
            </motion.header>

            <motion.div
                className={styles.grid}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                <motion.div className={styles.mainContent} variants={fadeInUp}>
                    <MediaGallery images={view.images} video={view.video} onImageClick={image.open} />
                    <ProjectMarkdown content={view.description} onImageClick={image.open} />
                    {view.children.length > 0 && (
                        <div className={styles.childGrid}>
                            {view.children.map((child, i) => <ProjectCard key={child.id} project={child} hue={((i + 1) % 6) + 1 as Hue} featured />)}
                        </div>
                    )}
                </motion.div>

                <motion.aside
                    className={styles.sidebar}
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    <ProjectInfoCard
                        heading={t('Project Info')}
                        rows={view.infoRows}
                        workDistribution={view.workDistribution}
                    />

                    {view.introduceLines.length > 0 && (
                        <ProjectIntroCard heading={t('Project Introduce')} lines={view.introduceLines} />
                    )}

                    {view.hasLinks && (
                        <QuickLinks heading={t('Quick Links')} links={view.quickLinks} onLinkClick={handleLinkClick} />
                    )}

                    <motion.div variants={fadeInUp}>
                        <BackToTop />
                    </motion.div>
                </motion.aside>
            </motion.div>

            {pdf.item && <PdfModal url={pdf.item.url} title={pdf.item.title} onClose={pdf.close} />}
            {code.item && <CodeModal url={code.item.url} title={code.item.title} onClose={code.close} />}
            {image.item && <ImageModal src={image.item} onClose={image.close} />}
        </PageTransition>
    );
};

export default ProjectDetail;
