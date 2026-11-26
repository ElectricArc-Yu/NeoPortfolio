import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { projects, type ProjectCollection } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import PageTransition from '@/shared/ui/PageTransition';
import SectionHeading, { type Hue } from '@/shared/ui/SectionHeading';
import { selectHomeSections, projectYear } from './model/projectSelectors';
import ProjectCard from './ui/ProjectCard';
import styles from './Home.module.css';

/** Game Jam entries show when the jam took place; tools show no date. */
const COLLECTIONS: { id: ProjectCollection; titleKey: string; latin: string; hue: Hue; showDate: boolean }[] = [
    { id: 'jam', titleKey: 'resume.export.section.jams', latin: 'Game Jams', hue: 4, showDate: true },
    { id: 'tools', titleKey: 'resume.export.section.tools', latin: 'Tools', hue: 3, showDate: false },
];

const Home: React.FC = () => {
    const { t, l } = useLocalized();
    const { subtitle } = usePageText('home');
    const sections = useMemo(() => selectHomeSections(projects), []);

    return (
        <PageTransition className={styles.container}>
            <section className={styles.hero}>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    <h1 className={styles.heroName}>{t('Chinese Name')}</h1>
                    <p className={styles.heroRole}>{subtitle}</p>
                    <p className={styles.heroFacts}>{t('page.home.facts')}</p>
                </motion.div>
            </section>

            <section className={styles.section}>
                <SectionHeading title={t('Commercial Projects')} latin="Commercial Works" hue={2} />
                <div className={styles.stack}>
                    {sections.commercial.map((p, i) => (
                        <ProjectCard key={p.id} project={p} hue={((i + 1) % 6) + 1 as Hue} featured />
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <SectionHeading title={t('Personal Projects')} latin="Personal Works" hue={1} />
                <div className={styles.stack}>
                    {sections.personal.map((p, i) => (
                        <ProjectCard key={p.id} project={p} hue={(i % 6) + 1 as Hue} featured />
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <SectionHeading title={t('Collection')} latin="Collections" hue={3} />
                <div className={styles.grid}>
                    {COLLECTIONS.map(c => (
                        <div
                            key={c.id}
                            className={styles.collection}
                            style={{ '--card-hue': `var(--hue-${c.hue})` } as React.CSSProperties}
                        >
                            <h3 className={styles.collectionTitle}>{t(c.titleKey)}</h3>
                            <ul className={styles.collectionList}>
                                {sections.collections[c.id].map(p => (
                                    <li key={p.id}>
                                        <NavLink to={`/project/${p.id}`}>{l(p.titles)}</NavLink>
                                        {c.showDate && <span>{p.startDate}</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <SectionHeading title={t('home.allProjects')} latin="Archive" hue={6} />
                <ul className={styles.archive}>
                    {sections.archive.map(p => (
                        <li key={p.id}>
                            <NavLink to={`/project/${p.id}`} className={styles.archiveRow}>
                                <span className={styles.archiveYear}>{projectYear(p)}</span>
                                <span className={styles.archiveTitle}>{l(p.titles)}</span>
                                <span className={styles.archiveDesc}>{l(p.shortDescriptions)}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </section>
        </PageTransition>
    );
};

export default Home;
