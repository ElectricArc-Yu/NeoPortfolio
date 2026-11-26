import React from 'react';
import type { PublicDoc } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { resolveLength, resolveOriginalLang } from '@/i18n/localize';
import { gddTypeOf } from '../model/documents';
import AbstractBlock from './AbstractBlock';
import GddTypeIcon from './GddTypeIcon';
import styles from '../Documents.module.css';

interface GddCardProps {
    doc: PublicDoc;
    abstractExpanded: boolean;
    onToggleAbstract: (id: string) => void;
    onOpenDoc: (doc: PublicDoc) => void;
}

const GddCard: React.FC<GddCardProps> = ({ doc, abstractExpanded, onToggleAbstract, onOpenDoc }) => {
    const { l, t, language } = useLocalized();
    const targetPosition = l(doc.targetPositions);
    const description = l(doc.descriptions) || '';
    const type = gddTypeOf(doc);

    return (
        <div className={styles.card} onClick={() => onOpenDoc(doc)}>
            <div className={styles.categoryBadge} data-category={type}>
                <GddTypeIcon type={type} />
            </div>

            <div className={styles.cardHeader}>
                <h3 className={styles.docTitle}>{l(doc.titles)}</h3>
            </div>

            <div className={styles.metaRow}>
                {doc.date && (
                    <>
                        <span className={styles.metaItem}>{doc.date}</span>
                        <span className={styles.separator}>|</span>
                    </>
                )}
                <span className={styles.metaItem}>{resolveOriginalLang(doc.originalLangs, language, t)}</span>
                <span className={styles.separator}>|</span>
                <span className={styles.metaItem}>{resolveLength(doc.lengths, language)}</span>
                {targetPosition && (
                    <>
                        <span className={styles.separator}>|</span>
                        <span className={`${styles.metaItem} ${styles.targetPosition}`}>
                            {t('Target')}: {targetPosition}
                        </span>
                    </>
                )}
            </div>

            {description && (
                <AbstractBlock
                    description={description}
                    expanded={abstractExpanded}
                    onToggle={() => onToggleAbstract(doc.id)}
                />
            )}
        </div>
    );
};

export default GddCard;
