import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
    expandLabel: string;
    collapseLabel: string;
    rows: TimelineRowView[];
}

/** Collapsed by default: the title opens it; the filters show only when it is open. */
const ProjectTimelineSection: React.FC<ProjectTimelineSectionProps> = ({
    title, filters, filter, onFilterChange, filterLabel, collectionLabel, expandLabel, collapseLabel, rows,
}) => {
    const [open, setOpen] = useState(false);
    const bodyId = useId();
    return (
        <ResumeSection>
            <div className={styles.timelineHeader}>
                <h2 className={styles.sectionTitle}>
                    <button
                        type="button"
                        className={styles.timelineToggle}
                        aria-expanded={open}
                        aria-controls={bodyId}
                        onClick={() => setOpen(o => !o)}
                    >
                        {title}
                        <span className={styles.timelineToggleHint}>
                            {open ? collapseLabel : expandLabel}
                            <ChevronDown size={16} className={open ? styles.chevronOpen : undefined} />
                        </span>
                    </button>
                </h2>
                {open && (
                    <div className={styles.filterGroup}>
                        {filters.map(f => (
                            <button key={f} className={`${styles.filterButton} ${filter === f ? styles.activeFilter : ''}`} onClick={() => onFilterChange(f)}>{filterLabel(f)}</button>
                        ))}
                    </div>
                )}
            </div>
            {open && (
                <div id={bodyId} className={styles.projectTimeline}>
                    {rows.map((row, idx) => (
                        <div key={idx}>
                            <TimelineRow row={row} collectionLabel={collectionLabel} />
                        </div>
                    ))}
                </div>
            )}
        </ResumeSection>
    );
};

export default ProjectTimelineSection;
