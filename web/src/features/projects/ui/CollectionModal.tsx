import React from 'react';
import { NavLink } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import type { Project } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { getAssetPath } from '@/shared/lib/assetPath';
import BaseModal from '@/shared/ui/BaseModal';
import { buildQuickLinks } from '../model/projectSelectors';
import styles from './CollectionModal.module.css';

interface CollectionModalProps {
    title: string;
    projects: Project[];
    /** `jam`: image, name + summary, team, time, theme. `tools`: name, summary and links only. */
    kind: 'jam' | 'tools';
    onClose: () => void;
}

function period(p: Project): string {
    if (!p.startDate) return '';
    return p.endDate && p.endDate !== p.startDate ? `${p.startDate} – ${p.endDate}` : p.startDate;
}

/** Every entry of a collection, one row each. */
const CollectionModal: React.FC<CollectionModalProps> = ({ title, projects, kind, onClose }) => {
    const { l, t } = useLocalized();

    /** The team as a role list when one is recorded, otherwise the head count. */
    const team = (p: Project) =>
        p.team?.length ? p.team.map(m => `${m.count} ${l(m.labels)}`).join(', ') : l(p.teamSizes);

    return (
        <BaseModal title={title} onClose={onClose} className={styles.modal}>
            <ul className={styles.list}>
                {projects.map(p => (
                    <li key={p.id} className={kind === 'jam' ? styles.jamRow : styles.toolRow}>
                        {kind === 'jam' && (
                            <div className={styles.thumb}>
                                {p.thumbnail && <img src={getAssetPath(p.thumbnail)} alt="" loading="lazy" />}
                            </div>
                        )}

                        <div className={styles.main}>
                            {p.legacy
                                ? <span className={styles.name}>{l(p.titles)}</span>
                                : <NavLink to={`/project/${p.id}`} onClick={onClose} className={styles.name}>{l(p.titles)}</NavLink>}
                            <p className={styles.summary}>{l(p.shortDescriptions)}</p>
                            {kind === 'tools' && (
                                <div className={styles.links}>
                                    {buildQuickLinks(p.links, l).filter(link => link.url).map(link => (
                                        <a key={link.key} href={getAssetPath(link.url)} target="_blank" rel="noopener noreferrer">
                                            {link.label || link.type} <ExternalLink size={12} />
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        {kind === 'jam' && (
                            <>
                                <dl className={styles.fact}>
                                    <dt>{t('Team Size')}</dt>
                                    <dd>{team(p)}</dd>
                                </dl>
                                <dl className={styles.fact}>
                                    <dt>{t('collection.time')}</dt>
                                    <dd>
                                        {period(p)}
                                        {p.jam?.length && <span className={styles.length}>{p.jam.length}</span>}
                                    </dd>
                                </dl>
                                <dl className={styles.fact}>
                                    <dt>{t('collection.theme')}</dt>
                                    <dd>{l(p.jam?.theme) || '—'}</dd>
                                </dl>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </BaseModal>
    );
};

export default CollectionModal;
