import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import type { Article } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { preprocessDoc } from '../lib/preprocess';
import styles from './DocArticle.module.css';

interface DocArticleProps {
    article: Article;
    /** The overlay shows its title in the modal header, so it hides the one here. */
    showTitle?: boolean;
}

/** A document's one-line summary and Markdown body (GitHub-flavoured: tables, task lists). */
const DocArticle: React.FC<DocArticleProps> = ({ article, showTitle = true }) => {
    const { l } = useLocalized();
    const body = l(article.bodies) || article.bodies.EN || '';
    const summary = l(article.summaries);

    return (
        <article className={styles.article}>
            {showTitle && <h1 className={styles.title}>{l(article.titles)}</h1>}
            {summary && <p className={styles.meta}>{summary}</p>}
            <div className={styles.prose}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{preprocessDoc(body)}</ReactMarkdown>
            </div>
        </article>
    );
};

export default DocArticle;
