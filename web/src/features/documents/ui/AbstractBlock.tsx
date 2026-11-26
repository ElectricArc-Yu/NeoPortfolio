import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLocalized } from '@/i18n/useLocalized';
import { truncateAbstract } from '../model/documents';
import styles from '../Documents.module.css';

interface AbstractBlockProps {
    description: string;
    expanded: boolean;
    onToggle: () => void;
    /** Prefix the text with the "Abstract:" label. */
    showLabel?: boolean;
}

/** Description text, truncated until expanded, with its Expand/Collapse button. */
const AbstractBlock: React.FC<AbstractBlockProps> = ({ description, expanded, onToggle, showLabel = false }) => {
    const { t } = useLocalized();
    const { text, isLong } = truncateAbstract(description, expanded);

    return (
        <div className={styles.description}>
            <span className={styles.abstractText}>
                {showLabel && (
                    <span className={styles.abstractLabel}>
                        {t('Abstract')}:{' '}
                    </span>
                )}
                {text}
            </span>
            {isLong && (
                <button
                    className={styles.expandBtn}
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggle();
                    }}
                >
                    {expanded ? (
                        <>{t('Collapse')} <ChevronUp size={14} /></>
                    ) : (
                        <>{t('Expand')} <ChevronDown size={14} /></>
                    )}
                </button>
            )}
        </div>
    );
};

export default AbstractBlock;
