import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { getComputedStatus, site } from '@/config/site';
import styles from './Navbar.module.css';

const StatusBadge: React.FC = () => {
    const { t } = useLanguage();
    const status = getComputedStatus();
    const color = site.statusColors[status];

    return (
        <span className={styles.statusBadge} style={{ background: color, boxShadow: `0 2px 8px ${color}66` }}>
            {t(`status.${status}`)}
        </span>
    );
};

export default StatusBadge;
