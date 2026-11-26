import React from 'react';
import type { PublicDoc } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { resolveLength, resolveOriginalLang } from '@/i18n/localize';
import { hasImpactFactor } from '../model/documents';
import AbstractBlock from './AbstractBlock';
import styles from '../Documents.module.css';

interface PaperCardProps {
    doc: PublicDoc;
    abstractExpanded: boolean;
    onToggleAbstract: (id: string) => void;
    onOpenUrl: (url: string) => void;
    onOpenDoc: (doc: PublicDoc) => void;
}

const PaperCard: React.FC<PaperCardProps> = ({ doc, abstractExpanded, onToggleAbstract, onOpenUrl, onOpenDoc }) => {
    const { l, t, language } = useLocalized();

    return (
        <div className={styles.paperCard}>
            <div className={styles.paperTopRow}>
                <div className={styles.paperInfoBadges}>
                    {doc.paperType && <span className={styles.paperTypeBadge}>{t(doc.paperType)}</span>}
                    {doc.journal && <span className={styles.journalBadge}>{doc.journal}</span>}
                    {hasImpactFactor(doc.impactFactor) && (
                        <span className={styles.impactFactorBadge}>
                            {t('documents.impactFactor')}: {doc.impactFactor}
                        </span>
                    )}
                </div>
                <div className={styles.paperLinks}>
                    {doc.preprintUrl !== undefined && (
                        <button
                            className={`${styles.paperLinkBtn} ${!doc.preprintUrl ? styles.disabled : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (doc.preprintUrl) onOpenUrl(doc.preprintUrl);
                            }}
                        >
                            {t('Preprint')}
                        </button>
                    )}
                    {doc.externalUrl !== undefined && (
                        <button
                            className={`${styles.paperLinkBtn} ${styles.primaryLink} ${!doc.externalUrl ? styles.disabled : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                onOpenDoc(doc);
                            }}
                        >
                            {t('Published')}
                        </button>
                    )}
                </div>
            </div>

            <h3 className={styles.paperTitle}>{l(doc.titles)}</h3>

            <div className={styles.paperBasicInfo}>
                {doc.date && (
                    <>
                        <span>{doc.date}</span>
                        <span className={styles.separator}>|</span>
                    </>
                )}
                <span>{resolveLength(doc.lengths, language)}</span>
                <span className={styles.separator}>|</span>
                <span>{resolveOriginalLang(doc.originalLangs, language, t)}</span>
            </div>

            <AbstractBlock
                description={l(doc.descriptions) || ''}
                expanded={abstractExpanded}
                onToggle={() => onToggleAbstract(doc.id)}
                showLabel
            />
        </div>
    );
};

export default PaperCard;
