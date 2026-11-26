import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/shared/lib/variants';
import Tag from '@/shared/ui/Tag';
import type { InfoRowView } from '../model/projectSelectors';
import WorkChart, { type WorkChartItem } from './WorkChart';
import styles from '../ProjectDetail.module.css';

const VALUE_CLASS: Record<'text' | 'highlight' | 'status', string | undefined> = {
    text: undefined,
    highlight: styles.highlight,
    status: styles.statusHighlight,
};

/** Role tags carry the accent; every other tag list is neutral, matching the project cards. */
const ACCENT_TAG_ROWS = new Set(['roles']);

const RowValue: React.FC<{ row: InfoRowView; workDistribution: WorkChartItem[] }> = ({ row, workDistribution }) => {
    switch (row.variant) {
        case 'distribution':
            return <WorkChart data={workDistribution} />;
        case 'tags':
            return (
                <div className={styles.tagList}>
                    {row.tags.map(tag => <Tag key={tag.id} tone={ACCENT_TAG_ROWS.has(row.key) ? 'accent' : 'neutral'}>{tag.label}</Tag>)}
                </div>
            );
        case 'team':
            return (
                <table className={styles.teamTable}>
                    <tbody>
                        {row.members.map(m => (
                            <tr key={m.role}>
                                <td className={styles.teamCount}>{m.count}</td>
                                <td>{m.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            );
        default:
            return <span className={VALUE_CLASS[row.variant]}>{row.value}</span>;
    }
};

/** One label/value line of the info card. */
export const InfoRow: React.FC<{ row: InfoRowView; workDistribution: WorkChartItem[] }> = ({ row, workDistribution }) => (
    <li>
        <span className={styles.rowLabel}>{row.label}</span>
        <RowValue row={row} workDistribution={workDistribution} />
    </li>
);

interface ProjectInfoCardProps {
    heading: string;
    rows: InfoRowView[];
    workDistribution: WorkChartItem[];
}

const ProjectInfoCard: React.FC<ProjectInfoCardProps> = ({ heading, rows, workDistribution }) => (
    <motion.div className={styles.card} variants={fadeInUp}>
        <h3>{heading}</h3>
        <ul className={styles.infoList}>
            {rows.map(row => <InfoRow key={row.key} row={row} workDistribution={workDistribution} />)}
        </ul>
    </motion.div>
);

export default ProjectInfoCard;
