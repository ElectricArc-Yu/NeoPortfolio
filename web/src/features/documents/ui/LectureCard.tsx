import React from 'react';
import { ExternalLink, Presentation } from 'lucide-react';
import type { PublicDoc } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { resolveOriginalLang } from '@/i18n/localize';
import { getLectureUrl } from '../model/documents';
import AbstractBlock from './AbstractBlock';
import styles from '../Documents.module.css';

interface LectureCardProps {
    doc: PublicDoc;
    abstractExpanded: boolean;
    onToggleAbstract: (id: string) => void;
    onOpenUrl: (url: string) => void;
}

const LectureCard: React.FC<LectureCardProps> = ({ doc, abstractExpanded, onToggleAbstract, onOpenUrl }) => {
    const { l, t, language } = useLocalized();
    const description = l(doc.descriptions) || '';
    const directUrl = getLectureUrl(doc);

    return (
        <div className={`${styles.paperCard} ${styles.lectureCard}`}>
            {/* Row 1: Venue + Type Badge + Direct Link */}
            <div className={styles.lectureTopRow}>
                <div className={styles.lectureVenueArea}>
                    <span className={styles.lectureTypeBadge}>
                        {doc.lectureType === 'Conference' ? t('Conference') : t('Lecture')}
                    </span>
                    {doc.venue && <span className={styles.lectureVenue}>{doc.venue}</span>}
                </div>
                {directUrl && (
                    <button
                        className={styles.lectureLinkBtn}
                        onClick={(e) => {
                            e.stopPropagation();
                            onOpenUrl(directUrl);
                        }}
                    >
                        <ExternalLink size={13} />
                        {t('View')}
                    </button>
                )}
            </div>

            {/* Row 2: Presentation Title */}
            <h3 className={styles.lectureTitle}>{l(doc.titles)}</h3>

            {/* Row 3: Date | Language | Duration | Deck */}
            <div className={styles.paperBasicInfo}>
                {doc.date && (
                    <>
                        <span>{doc.date}</span>
                        <span className={styles.separator}>|</span>
                    </>
                )}
                <span>{resolveOriginalLang(doc.originalLangs, language, t)}</span>
                {doc.duration && (
                    <>
                        <span className={styles.separator}>|</span>
                        <span>{doc.duration}</span>
                    </>
                )}
                {doc.deckUrl && (
                    <>
                        <span className={styles.separator}>|</span>
                        <a
                            href={doc.deckUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.deckLink}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Presentation size={13} />
                            {t('documents.deck')}
                        </a>
                    </>
                )}
            </div>

            {/* Row 4: Abstract */}
            {description && (
                <AbstractBlock
                    description={description}
                    expanded={abstractExpanded}
                    onToggle={() => onToggleAbstract(doc.id)}
                    showLabel
                />
            )}
        </div>
    );
};

export default LectureCard;
