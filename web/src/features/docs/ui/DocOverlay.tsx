import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import type { Article } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import BaseModal from '@/shared/ui/BaseModal';
import DocArticle from './DocArticle';
import styles from '../Docs.module.css';

/** A document in the reading overlay, with a link that opens it as its own page. */
const DocOverlay: React.FC<{ article: Article; onClose: () => void }> = ({ article, onClose }) => {
    const { l, t } = useLocalized();
    return (
        <BaseModal
            title={l(article.titles)}
            onClose={onClose}
            className={styles.overlay}
            headerContent={
                <Link to={`/docs/${article.id}`} target="_blank" className={styles.openPage}>
                    {t('docs.openPage')} <ExternalLink size={14} />
                </Link>
            }
        >
            <div className={styles.overlayBody}>
                <DocArticle article={article} showTitle={false} />
            </div>
        </BaseModal>
    );
};

export default DocOverlay;
