import React from 'react';
import type { TimelineFilter } from '../model/timeline';
import type { TimelineRowView } from '../model/useResumeView';
import ResumeSection from './ResumeSection';
import TimelineRow from './TimelineRow';
import styles from '../Resume.module.css';

interface ProjectTimelineSectionProps {
    title: string;
    filters: readonly TimelineFilter[];
    filter: TimelineFilter;
    onFilterChange: (filter: TimelineFilter) => void;
    /** Label for a filter button. */
    filterLabel: (filter: TimelineFilter) => string;
    collectionLabel: string;
    rows: TimelineRowView[];
}

const ProjectTimelineSection: React.FC<ProjectTimelineSectionProps> = ({
    title, filters, filter, onFilterChange, filterLabel, collectionLabel, rows,
}) => (
    <ResumeSection>
        <div className={styles.timelineHeader}>
            <h2 className={styles.sectionTitle}>{title}</h2>
            <div className={styles.filterGroup}>
                {filters.map(f => (
                    <button key={f} className={`${styles.filterButton} ${filter === f ? styles.activeFilter : ''}`} onClick={() => onFilterChange(f)}>{filterLabel(f)}</button>
                ))}
            </div>
        </div>
        <div className={styles.projectTimeline}>
            {rows.map((row, idx) => (
                <div key={idx}>
                    <TimelineRow row={row} collectionLabel={collectionLabel} />
                </div>
            ))}
        </div>
    </ResumeSection>
);

export default ProjectTimelineSection;
