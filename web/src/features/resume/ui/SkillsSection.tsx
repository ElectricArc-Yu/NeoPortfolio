import React from 'react';
import Tag from '@/shared/ui/Tag';
import type { SkillCategoryView } from '../model/useResumeView';
import ResumeSection from './ResumeSection';
import styles from '../Resume.module.css';

interface SkillsSectionProps {
    categories: SkillCategoryView[];
}

/** One section per skill category (Focus Areas, Tech Stack), each with its own heading. */
const SkillsSection: React.FC<SkillsSectionProps> = ({ categories }) => (
    <>
        {categories.map(cat => (
            <ResumeSection key={cat.title} title={cat.title}>
                <div className={styles.skillList}>
                    {cat.items.map(item => (
                        <Tag key={item.name} tone={item.highlight ? 'accent' : 'neutral'}>{item.name}</Tag>
                    ))}
                </div>
            </ResumeSection>
        ))}
    </>
);

export default SkillsSection;
