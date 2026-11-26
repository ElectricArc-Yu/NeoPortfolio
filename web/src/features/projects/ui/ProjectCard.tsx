import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Project } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import type { Hue } from '@/shared/ui/SectionHeading';
import { getAssetPath } from '@/shared/lib/assetPath';
import { fadeInUp, viewportConfig } from '@/shared/lib/variants';
import { cardMetric, hasGdd, toGameTypes } from '../model/projectSelectors';
import Tag from '@/shared/ui/Tag';
import DocumentIcon from './DocumentIcon';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    project: Project;
    /** Accent hue for this card; cards in a list cycle through the palette. */
    hue?: Hue;
    /** Wide layout: image beside the text. */
    featured?: boolean;
    /** Small tile for the home grid: two-line summary, role and first type only. */
    compact?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, hue = 1, featured = false, compact = false }) => {
    const { l, t } = useLocalized();
    const title = l(project.titles);
    const metric = cardMetric(project, l);
    const status = l(project.status);

    return (
        <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className={styles.wrapper}
            style={{ '--card-hue': `var(--hue-${hue})`, '--tag-hue': `var(--hue-${hue})` } as React.CSSProperties}
        >
            <NavLink to={`/project/${project.id}`} className={`${styles.card} ${featured ? styles.featured : ''} ${compact ? styles.compact : ''}`}>
                <div className={styles.media}>
                    {project.thumbnail ? (
                        <div className={styles.image} style={{ backgroundImage: `url(${getAssetPath(project.thumbnail)})` }} />
                    ) : (
                        <div className={styles.placeholder} aria-hidden="true">{title}</div>
                    )}
                    {hasGdd(project) && (
                        <span className={styles.gddBadge} title={t('GDD Available')}>
                            <DocumentIcon className={styles.gddIcon} />
                            GDD
                        </span>
                    )}
                </div>

                <div className={styles.body}>
                    <div className={styles.header}>
                        <h3 className={styles.title}>{title}</h3>
                        {metric ? (
                            <span className={styles.metric}>{metric}</span>
                        ) : status ? (
                            <span className={styles.status}>{status}</span>
                        ) : null}
                    </div>
                    <span className={styles.rule} aria-hidden="true" />
                    <p className={styles.description}>{l(project.shortDescriptions)}</p>
                    <div className={styles.tags}>
                        {project.role.slice(0, compact ? 1 : 2).map(role => (
                            <Tag key={role} tone="accent">{t(role)}</Tag>
                        ))}
                        {toGameTypes(project.gameType).slice(0, compact ? 1 : undefined).map(type => (
                            <Tag key={type}>{t(type)}</Tag>
                        ))}
                    </div>
                </div>
            </NavLink>
        </motion.div>
    );
};

export default ProjectCard;
