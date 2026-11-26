import React from 'react';
import type { Localized } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import styles from './WorkChart.module.css';

export interface WorkChartItem {
    labels: Localized;
    percentage: number;
}

interface WorkChartProps {
    data: WorkChartItem[];
}

/** One row per item: label, a short bar scaled to its share, and the percentage. */
const WorkChart: React.FC<WorkChartProps> = ({ data }) => {
    const { l, t } = useLocalized();

    return (
        <ul className={styles.chart}>
            {data.map((item, i) => (
                <li key={i} className={styles.row}>
                    <span className={styles.name}>{l(item.labels) || t('projects.unknown')}</span>
                    <span className={styles.track} aria-hidden="true">
                        <span
                            className={styles.fill}
                            style={{ width: `${Math.min(item.percentage, 100)}%`, background: `var(--hue-${(i % 6) + 1})` }}
                        />
                    </span>
                    <span className={styles.value}>{item.percentage}%</span>
                </li>
            ))}
        </ul>
    );
};

export default WorkChart;
