import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import PageTransition from '@/shared/ui/PageTransition';
import { fadeInUp } from '@/shared/lib/variants';
import { useResumeView } from './model/useResumeView';
import ResumeErrorBoundary from './ui/ResumeErrorBoundary';
import ResumeDownloads from './ui/ResumeDownloads';
import ResumeHeader from './ui/ResumeHeader';
import ResumeLoadError from './ui/ResumeLoadError';
import ExperienceSection from './ui/ExperienceSection';
import SkillsSection from './ui/SkillsSection';
import EducationSection from './ui/EducationSection';
import ProjectTimelineSection from './ui/ProjectTimelineSection';
import GroupModal from './ui/GroupModal';
import ProjectDetailModal from './ui/ProjectDetailModal';
import styles from './Resume.module.css';

const ResumeContent: React.FC = () => {
    const view = useResumeView();
    const { t } = view;

    if (view.error) {
        return <ResumeLoadError title={t('Resume Load Failed')} message={view.error} retryLabel={t('Retry')} onRetry={view.retry} />;
    }

    return (
        <div className={styles.resumeContentWrapper}>
            <ResumeHeader {...view.header} actions={<ResumeDownloads />} />

            <div className={styles.mainGrid}>
                <div className={styles.primaryColumn}>
                    <ExperienceSection title={t('Experience')} jobs={view.experience} />
                </div>

                <div className={styles.secondaryColumn}>
                    <SkillsSection categories={view.skills} />
                    <EducationSection
                        title={t('Education')}
                        items={view.education}
                        offerLabel={view.offerLabel}
                        isEnglish={view.language === 'EN'}
                    />
                </div>
            </div>

            {view.cta && (
                <motion.div className={styles.actions} style={{ marginBottom: '4rem' }} variants={fadeInUp} initial="hidden" animate="visible">
                    <Link className={styles.pdfButton} to={view.cta.link}>
                        <Send size={18} />
                        {view.cta.text}
                    </Link>
                </motion.div>
            )}

            <ProjectTimelineSection
                title={t('Project Timeline')}
                filters={view.filters}
                filter={view.filter}
                onFilterChange={view.setFilter}
                filterLabel={t}
                collectionLabel={t('Collection')}
                rows={view.timeline}
            />

            <AnimatePresence>
                {view.groupModal && (
                    <GroupModal key="group" group={view.groupModal} onClose={view.closeGroup} onSelect={view.selectProject} />
                )}

                {view.projectDetail && (
                    <ProjectDetailModal key="detail" project={view.projectDetail} onClose={view.closeProject} onNavigate={view.closeAll} />
                )}
            </AnimatePresence>
        </div>
    );
};

const Resume: React.FC = () => (
    <ResumeErrorBoundary>
        <PageTransition className={styles.container}>
            <ResumeContent />
        </PageTransition>
    </ResumeErrorBoundary>
);

export default Resume;
