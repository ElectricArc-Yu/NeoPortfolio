import React, { useMemo, useState } from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { projects, type ProjectCollection } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import PageTransition from '@/shared/ui/PageTransition';
import SectionHeading, { type Hue } from '@/shared/ui/SectionHeading';
import { buildQuickLinks, selectHomeSections } from './model/projectSelectors';
import { getAssetPath } from '@/shared/lib/assetPath';
import ProjectCard from './ui/ProjectCard';
import CollectionModal from './ui/CollectionModal';
import styles from './Home.module.css';

/** Game Jam rows show the jam length and theme; tool rows show the name only. */
const COLLECTIONS: { id: ProjectCollection; titleKey: string; hue: Hue }[] = [
    { id: 'jam', titleKey: 'resume.export.section.jams', hue: 4 },
    { id: 'tools', titleKey: 'resume.export.section.tools', hue: 3 },
];

const Home: React.FC = () => {
    const { t, l } = useLocalized();
    const { subtitle } = usePageText('home');
    const sections = useMemo(() => selectHomeSections(projects), []);
    const [openCollection, setOpenCollection] = useState<ProjectCollection | null>(null);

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
                <div className={styles.tiles}>
                    {sections.commercial.map((p, i) => (
                        <ProjectCard key={p.id} project={p} hue={((i + 1) % 6) + 1 as Hue} compact />
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <SectionHeading title={t('Personal Projects')} latin="Personal Works" hue={1} />
                <div className={styles.tiles}>
                    {sections.personal.map((p, i) => (
                        <ProjectCard key={p.id} project={p} hue={(i % 6) + 1 as Hue} compact />
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <SectionHeading title={t('Collection')} latin="Collections" hue={3} />
                <div className={styles.grid}>
                    {COLLECTIONS.map(c => (
                        <button
                            key={c.id}
                            type="button"
                            className={styles.collection}
                            style={{ '--card-hue': `var(--hue-${c.hue})` } as React.CSSProperties}
                            onClick={() => setOpenCollection(c.id)}
                        >
                            <span className={styles.collectionHead}>
                                <span className={styles.collectionTitle}>{t(c.titleKey)}</span>
                                <span className={styles.collectionMore}>
                                    {sections.collections[c.id].length} <ChevronRight size={16} />
                                </span>
                            </span>
                            <ul className={styles.collectionList}>
                                {sections.collections[c.id].map(p => (
                                    <li key={p.id}>
                                        <span>{l(p.titles)}</span>
                                        {c.id === 'jam' && (
                                            <span className={styles.jamMeta}>
                                                {[p.jam?.length, l(p.jam?.theme)].filter(Boolean).join(' · ')}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </button>
                    ))}
                </div>
            </section>

            {openCollection && (
                <CollectionModal
                    title={t(COLLECTIONS.find(c => c.id === openCollection)!.titleKey)}
                    projects={sections.collections[openCollection]}
                    kind={openCollection}
                    onClose={() => setOpenCollection(null)}
                />
            )}

            <section className={styles.section}>
                <SectionHeading title={t('home.allProjects')} latin="All Projects" hue={6} />
                <ul className={styles.archive}>
                    {sections.all.map((p, i) => {
                        const links = (
                            <span className={styles.archiveLinks}>
                                {buildQuickLinks(p.links, l).filter(link => link.url && link.type !== 'code').map(link => (
                                    <a key={link.key} href={getAssetPath(link.url)} target="_blank" rel="noopener noreferrer">
                                        {link.label} <ExternalLink size={12} />
                                    </a>
                                ))}
                            </span>
                        );
                        // No image: the name in colour instead, like the cards.
                        const thumb = p.thumbnail
                            ? <img src={getAssetPath(p.thumbnail)} alt="" loading="lazy" />
                            : <span className={styles.thumbText}>{l(p.titles)}</span>;
                        const hue = { '--card-hue': `var(--hue-${(i % 6) + 1})` } as React.CSSProperties;
                        // Old work: image, name and links only, no page to open.
                        if (p.legacy) {
                            return (
                                <li key={p.id} className={`${styles.archiveRow} ${styles.legacyRow}`}>
                                    <span className={styles.archiveThumb} style={hue} aria-hidden="true">{thumb}</span>
                                    <div className={styles.archiveLine}>
                                        <span className={styles.legacyTitle}>{l(p.titles)}</span>
                                        {links}
                                    </div>
                                </li>
                            );
                        }
                        return (
                            <li key={p.id} className={styles.archiveRow}>
                                <NavLink to={`/project/${p.id}`} className={styles.archiveThumb} style={hue} tabIndex={-1} aria-hidden="true">
                                    {thumb}
                                </NavLink>
                                <div className={styles.archiveMain}>
                                    <div className={styles.archiveLine}>
                                        <NavLink to={`/project/${p.id}`} className={styles.archiveTitle}>{l(p.titles)}</NavLink>
                                        {links}
                                    </div>
                                    <p className={styles.archiveDesc}>{l(p.shortDescriptions)}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </PageTransition>
    );
};

export default Home;
