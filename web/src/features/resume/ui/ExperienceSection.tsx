import React from 'react';
import type { DetailPointView, ExperienceView } from '../model/useResumeView';
import ResumeSection from './ResumeSection';
import styles from '../Resume.module.css';

const DetailPoint: React.FC<{ point: DetailPointView }> = ({ point }) => {
    if (point.badge === undefined && !point.text) return null;
    return point.badge !== undefined ? (
        <div className={styles.pointContent}>
            <span className={styles.detailBadge}>{point.badge}</span>
            <span className={styles.detailText}>{point.text}</span>
        </div>
    ) : (
        <div className={styles.pointContent}>{point.text}</div>
    );
};

const ExperienceItem: React.FC<{ job: ExperienceView }> = ({ job }) => (
    <div className={styles.timelineItem}>
        <div className={styles.timelineDot} />
        <div className={styles.jobHeader}>
            <div className={styles.roleHeader}>
                <h3 className={styles.jobRole}>{job.role}</h3>
                <span className={styles.period}>{job.period}</span>
            </div>
            <div className={styles.companyRow}>
                <span className={styles.company}>{job.company}</span>
                <span className={styles.companySize}>{job.size}</span>
            </div>
        </div>
        <ul className={styles.details}>
            {job.details.map((p, j) => <li key={j}><DetailPoint point={p} /></li>)}
        </ul>
    </div>
);

interface ExperienceSectionProps {
    title: string;
    jobs: ExperienceView[];
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ title, jobs }) => (
    <ResumeSection title={title}>
        <div className={styles.timeline}>
            {jobs.map((job, i) => <ExperienceItem key={i} job={job} />)}
        </div>
    </ResumeSection>
);

export default ExperienceSection;
