import React from 'react';
import { ExternalLink, FileText, PenTool } from 'lucide-react';
import { articles, workExamplesData, type Article } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import { getAssetPath } from '@/shared/lib/assetPath';
import { usePreview } from '@/shared/hooks/usePreview';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import PdfModal from '@/shared/ui/PdfModal';
import DocOverlay from '@/features/docs/ui/DocOverlay';
import styles from './WorkExamples.module.css';

/**
 * Translated excerpts of real design documents, titles only. An entry with `doc` opens in the
 * reading overlay, `url` (PDF) in the PDF viewer, `link` (a web tool) in a new tab; one with
 * none of these is listed but not clickable yet.
 */
const WorkExamples: React.FC = () => {
    const { l } = useLocalized();
    const { title } = usePageText('workExamples');
    const pdf = usePreview<{ url: string; title: string }>();
    const doc = usePreview<Article>();

    return (
        <PageTransition className={styles.page}>
            <PageHeader title={title} subtitle={l(workExamplesData.intro) ?? ''} latin="Work Examples" hue={5} />

            <ul className={styles.list}>
                {workExamplesData.items.map(item => {
                    const name = l(item.titles) ?? '';
                    const article = item.doc ? articles.find(a => a.id === item.doc) : undefined;
                    const open = article
                        ? () => doc.open(article)
                        : item.url
                            ? () => pdf.open({ url: getAssetPath(item.url!), title: name })
                            : undefined;
                    return (
                        <li key={item.id}>
                            {item.link ? (
                                <a className={styles.row} href={item.link} target="_blank" rel="noopener noreferrer">
                                    <PenTool size={16} className={styles.icon} />
                                    <span>{name}</span>
                                    <ExternalLink size={14} className={styles.external} />
                                </a>
                            ) : open ? (
                                <button type="button" className={styles.row} onClick={open}>
                                    <FileText size={16} className={styles.icon} />
                                    <span>{name}</span>
                                </button>
                            ) : (
                                <div className={`${styles.row} ${styles.pending}`}>
                                    <FileText size={16} className={styles.icon} />
                                    <span>{name}</span>
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>

            {doc.item && <DocOverlay article={doc.item} onClose={doc.close} />}
            {pdf.item && <PdfModal url={pdf.item.url} title={pdf.item.title} onClose={pdf.close} />}
        </PageTransition>
    );
};

export default WorkExamples;
