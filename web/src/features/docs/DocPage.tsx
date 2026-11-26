import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { articles } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { usePageTitle } from '@/shared/hooks/usePageTitle';
import PageTransition from '@/shared/ui/PageTransition';
import DocArticle from './ui/DocArticle';
import styles from './Docs.module.css';

/** One document as its own page, at /docs/<id>. */
const DocPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { l, t } = useLocalized();
    const article = articles.find(a => a.id === id);
    usePageTitle(article ? l(article.titles) : undefined);

    // The document list only exists in development; elsewhere documents are reached from Work Examples.
    const back = import.meta.env.DEV ? '/docs' : '/work-examples';
    if (!article) return <Navigate to={back} replace />;

    return (
        <PageTransition className={styles.standalone}>
            <Link to={back} className={styles.back}>← {t('docs.back')}</Link>
            <DocArticle article={article} />
        </PageTransition>
    );
};

export default DocPage;
