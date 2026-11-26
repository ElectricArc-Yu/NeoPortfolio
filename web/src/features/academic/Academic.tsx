import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ExternalLink, FileText, GraduationCap, Layers, Mail } from 'lucide-react';
import { articles, mediaSeries, publicDocs, resumeData, type Article, type Localized, type PublicDoc } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import { getAssetPath } from '@/shared/lib/assetPath';
import { formatUnit } from '@/shared/lib/formatters';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import BaseModal from '@/shared/ui/BaseModal';
import SectionHeading from '@/shared/ui/SectionHeading';
import Tag from '@/shared/ui/Tag';
import DocOverlay from '@/features/docs/ui/DocOverlay';
import PaperFigure from './ui/PaperFigures';
import styles from './Academic.module.css';

/** Reading order: the taxonomy, the operator built on it, the study that tests both, then the parallel framework. */
const PAPER_ORDER = ['tsab', 'ppfro', 'validation', 'mygo'];
const SHORT_NAMES: Record<string, string> = { tsab: 'TSAB', ppfro: 'PPFRO', validation: 'Validation', mygo: 'MYGO' };
const ACADEMIC_CV_URL = '/assets/docs/YuChenhaoran_AcademicCV.pdf';
const ACADEMIC_EMAIL = 'G6135937@live.tees.ac.uk';

const RESEARCH_INTERESTS: Localized[] = [
    { CN: '设计干预', EN: 'Design intervention', JA: 'デザイン介入' },
    { CN: '数字游戏中的玩家体验', EN: 'Player experience in digital games', JA: 'デジタルゲームにおけるプレイヤー体験' },
    { CN: '用户体验建模', EN: 'User experience modeling', JA: 'ユーザー体験のモデリング' },
    { CN: '游戏设计理论', EN: 'Game design theory', JA: 'ゲームデザイン理論' },
];

/** Analysis & Guide: web documents, shown in development only for now. */
const GUIDE_DOCS = ['emotional-design', 'professional-communication'];
/** The community event, shown in full from Work Examples; here it is one row. */
const EVENT_DOC = 'highball-saturday';

const papers: PublicDoc[] = publicDocs
    .filter(d => d.category === 'Paper')
    .sort((a, b) => PAPER_ORDER.indexOf(a.id) - PAPER_ORDER.indexOf(b.id));
const gdl100 = mediaSeries.find(s => s.id === 'gdl100');
const guides = GUIDE_DOCS.flatMap(id => articles.find(a => a.id === id) ?? []);

/** Splits "Under Review · IEEE Transactions on Games" into a localized status plus the venue. */
function paperStatus(journal: string | undefined, t: (key: string) => string) {
    if (!journal) return { label: '', live: false };
    const [state, venue] = journal.split(' · ');
    const live = /under review/i.test(state);
    const label = live ? t('Under review') : t('Manuscript in preparation');
    return { label: venue ? `${label} · ${venue}` : label, live };
}

const PaperCard: React.FC<{ paper: PublicDoc }> = ({ paper }) => {
    const { t, l } = useLocalized();
    const status = paperStatus(paper.journal, t);
    return (
        <li className={styles.paper}>
            <div className={styles.paperHead}>
                <span className={styles.shortName}>{SHORT_NAMES[paper.id] ?? paper.id}</span>
                <span className={`${styles.status} ${status.live ? styles.statusLive : ''}`}>{status.label}</span>
            </div>
            <h3 className={styles.paperTitle} lang="en">{paper.titles.EN}</h3>
            {paper.summaries && <p className={styles.summary}>{l(paper.summaries)}</p>}
            <PaperFigure id={paper.id} />
            <details className={styles.abstract}>
                <summary>{t('academic.abstract')}</summary>
                <p lang="en">{paper.descriptions.EN}</p>
                {paper.keywords && paper.keywords.length > 0 && (
                    <p className={styles.keywords} lang="en">
                        <strong>Keywords:</strong> {paper.keywords.join('; ')}
                    </p>
                )}
            </details>
            {paper.preprintUrl && (
                <a className={styles.preprint} href={paper.preprintUrl} target="_blank" rel="noopener noreferrer">
                    Previous Version on TechRxiv <ExternalLink size={13} />
                </a>
            )}
        </li>
    );
};

/** A document row: title with its summary underneath, and a Draft tag when it is not published. */
const ArticleRow: React.FC<{ article: Article; onOpen: (article: Article) => void }> = ({ article, onOpen }) => {
    const { l, t } = useLocalized();
    return (
        <li>
            <button type="button" className={styles.row} onClick={() => onOpen(article)}>
                <FileText size={16} className={styles.rowIcon} />
                <span className={styles.rowBody}>
                    <span className={styles.rowTitle}>{l(article.titles)}</span>
                    {article.summaries && <span className={styles.rowSummary}>{l(article.summaries)}</span>}
                </span>
                {article.draft && <span className={styles.draftTag}>{t('academic.draft')}</span>}
            </button>
        </li>
    );
};

const Academic: React.FC = () => {
    const { t, l, language } = useLocalized();
    const { title } = usePageText('academic');
    const [podcastOpen, setPodcastOpen] = useState(false);
    const [openArticle, setOpenArticle] = useState<Article | null>(null);
    const event = articles.find(a => a.id === EVENT_DOC);

    const platformLinks = (links: { platform: string; urls: Localized }[] = []) =>
        links.flatMap(link => {
            const url = l(link.urls);
            return url ? [{ label: link.platform, url }] : [];
        });

    return (
        <PageTransition className={styles.page}>
            <div className={styles.head}>
                <div className={styles.headMain}>
                    <PageHeader title={title} subtitle="" latin="Academic" hue={6} />
                </div>
                <div className={styles.headActions}>
                    <a className={styles.download} href={getAssetPath(ACADEMIC_CV_URL)} download>
                        <GraduationCap size={16} />
                        {t('Download Academic')}
                    </a>
                    <a className={`${styles.download} ${styles.contact}`} href={`mailto:${ACADEMIC_EMAIL}`}>
                        <Mail size={16} />
                        {t('Contact Me')}
                    </a>
                </div>
            </div>

            <section>
                <SectionHeading title={t('academic.interests')} latin="Research Interests" hue={1} />
                <div className={styles.tagRow}>
                    {RESEARCH_INTERESTS.map(i => <Tag key={i.EN} tone="accent" className={styles.interestTag}>{l(i)}</Tag>)}
                </div>
            </section>

            <section>
                <SectionHeading title={t('academic.papers')} latin="Papers" hue={2} />
                <ol className={styles.papers}>
                    {papers.map(paper => <PaperCard key={paper.id} paper={paper} />)}
                </ol>
            </section>

            <section>
                <SectionHeading title={t('academic.guides')} latin="Analysis & Guides" hue={3} />
                <ul className={styles.rows}>
                    {gdl100 && (
                        <li>
                            <button type="button" className={styles.row} onClick={() => setPodcastOpen(true)}>
                                <Layers size={16} className={styles.rowIcon} />
                                <span className={styles.rowTitle}>{l(gdl100.seriesNames)}</span>
                                <span className={styles.rowMeta}>
                                    {formatUnit(gdl100.podcastEpisodes?.length ?? 0, 'Episodes', language, t)}
                                </span>
                            </button>
                        </li>
                    )}
                    {/* Drafts: only in development until it is decided where they go. */}
                    {guides.map(doc => <ArticleRow key={doc.id} article={doc} onOpen={setOpenArticle} />)}
                </ul>
            </section>

            <section>
                <SectionHeading title={t('Education')} latin="Education" hue={1} />
                <ul className={styles.rows}>
                    {resumeData.education.map(edu => (
                        <li key={`${edu.period}-${edu.schools.EN}`} className={styles.eduRow}>
                            <span className={styles.rowMeta}>{edu.period.replace(' - ', ' – ')}</span>
                            <span className={styles.rowTitle}>{l(edu.schools)}</span>
                            <span className={styles.eduDegree}>{l(edu.degrees)}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Not in the release build. */}
            {import.meta.env.DEV && (
                <section>
                    <SectionHeading title={t('academic.community')} latin="Community & Teaching" hue={2} />
                    <ul className={styles.rows}>
                        <li>
                            <NavLink to="/community" className={styles.row}>
                                <span className={styles.rowTitle}>{t('page.community.title')}</span>
                                <span className={styles.rowMeta}>{t('page.community.subtitle')}</span>
                            </NavLink>
                        </li>
                        {event && <ArticleRow article={event} onOpen={setOpenArticle} />}
                        <li className={styles.linkRow}>
                            <span className={styles.rowTitle}>{t('academic.mentoring')}</span>
                        </li>
                    </ul>
                </section>
            )}

            {podcastOpen && gdl100 && (
                <BaseModal
                    title={l(gdl100.seriesNames) ?? ''}
                    onClose={() => setPodcastOpen(false)}
                    className={styles.episodesModal}
                    headerContent={
                        <span className={styles.episodeLinks}>
                            {platformLinks(gdl100.mainLinks).map(link => (
                                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                                    {link.label} <ExternalLink size={13} />
                                </a>
                            ))}
                        </span>
                    }
                >
                    <div className={styles.episodesBody}>
                        {l(gdl100.descriptions) && <p className={styles.episodesIntro}>{l(gdl100.descriptions)}</p>}
                        <ol className={styles.episodes}>
                            {gdl100.podcastEpisodes?.map(ep => (
                                <li key={ep.id} className={styles.episode}>
                                    <span className={styles.episodeNo}>{ep.episodeNumber}</span>
                                    <span className={styles.episodeTitle}>{l(ep.titles)}</span>
                                    <span className={styles.rowMeta}>{ep.scheduledDate}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </BaseModal>
            )}

            {openArticle && <DocOverlay article={openArticle} onClose={() => setOpenArticle(null)} />}

        </PageTransition>
    );
};

export default Academic;
