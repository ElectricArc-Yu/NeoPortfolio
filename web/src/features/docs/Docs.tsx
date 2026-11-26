import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { articles } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import DocOverlay from './ui/DocOverlay';
import styles from './Docs.module.css';

/**
 * Document list. Clicking a row opens the document in an overlay; the open document is kept
 * in `?doc=<id>` so the overlay can be linked, and the overlay can open the document as its own page.
 */
const Docs: React.FC = () => {
    const { l, t } = useLocalized();
    const { title, subtitle } = usePageText('docs');
    const [params, setParams] = useSearchParams();
    const openId = params.get('doc');
    const open = articles.find(a => a.id === openId);

    const show = (id: string | null) => setParams(id ? { doc: id } : {}, { replace: !id });

    return (
        <PageTransition className={styles.page}>
            <PageHeader title={title} subtitle={subtitle} latin="Documents" hue={3} />

            {articles.length === 0 ? (
                <p className={styles.empty}>{t('docs.empty')}</p>
            ) : (
                <ul className={styles.list}>
                    {articles.map(a => (
                        <li key={a.id}>
                            <button type="button" className={styles.row} onClick={() => show(a.id)}>
                                <FileText size={16} className={styles.icon} />
                                <span className={styles.text}>
                                    <span className={styles.title}>
                                        {l(a.titles)}
                                        {a.draft && <span className={styles.draft}>draft</span>}
                                    </span>
                                    {a.summaries && <span className={styles.summary}>{l(a.summaries)}</span>}
                                </span>
                                <span className={styles.meta}>{[l(a.categories), a.date].filter(Boolean).join(' / ')}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {open && <DocOverlay article={open} onClose={() => show(null)} />}
        </PageTransition>
    );
};

export default Docs;
