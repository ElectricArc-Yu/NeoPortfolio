import React from 'react';
import { GraduationCap, Trophy } from 'lucide-react';
import type { EducationView } from '../model/useResumeView';
import ResumeSection from './ResumeSection';
import styles from '../Resume.module.css';

interface EducationItemProps {
    edu: EducationView;
    offerLabel: string;
    isEnglish: boolean;
}

const EducationItem: React.FC<EducationItemProps> = ({ edu, offerLabel, isEnglish }) => (
    <div className={`${styles.educationItem} ${edu.inProgress ? styles.educationInProgress : ''}`}>
        <div className={`${styles.educationHeaderFull} ${isEnglish ? styles.enHeader : ''}`}>
            <h3 className={styles.schoolNameFull}>{edu.school}</h3>
        </div>
        <div className={styles.eduMetaRow}>
            <span className={styles.period}>{edu.period}</span>
            {edu.inProgress ? (
                <span className={styles.offerBadge}>{offerLabel}</span>
            ) : (
                edu.gpa && <span className={styles.gpa}>GPA: {edu.gpa}</span>
            )}
        </div>
        <p className={styles.degreeFull}>{edu.degree}</p>

        {edu.awards.length > 0 && (
            <div className={styles.awardsSection}>
                <div className={styles.awardItem}>
                    <Trophy size={14} style={{ marginRight: '6px' }} />
                    <div className={styles.awardsListContainer}>
                        {edu.awards.map((award, j) => (
                            <span key={j} className={styles.awardText}>{award}</span>
                        ))}
                    </div>
                </div>
            </div>
        )}
    </div>
);

interface EducationSectionProps extends Omit<EducationItemProps, 'edu'> {
    title: string;
    items: EducationView[];
}

const EducationSection: React.FC<EducationSectionProps> = ({ title, items, ...itemProps }) => (
    <ResumeSection
        title={<>
            <GraduationCap size={20} style={{ marginRight: '10px' }} />
            {title}
        </>}
    >
        <div className={styles.educationList}>
            {items.map((edu, i) => <EducationItem key={i} edu={edu} {...itemProps} />)}
        </div>
    </ResumeSection>
);

export default EducationSection;
