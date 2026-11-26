import React from 'react';
import { BookOpen, FileText, Mic } from 'lucide-react';
import { publicDocs } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import PdfModal from '@/shared/ui/PdfModal';
import { GDD_TYPE_ORDER } from './model/documents';
import { useDocumentsView } from './model/useDocumentsView';
import BadgeWall from './ui/BadgeWall';
import CategorySection from './ui/CategorySection';
import DocSection from './ui/DocSection';
import GddCard from './ui/GddCard';
import LectureCard from './ui/LectureCard';
import PaperCard from './ui/PaperCard';
import styles from './Documents.module.css';

const Documents: React.FC = () => {
    const { t } = useLocalized();
    const { title, subtitle } = usePageText('documents');
    const view = useDocumentsView(publicDocs);
    const showHeadings = !view.selectedPublisher;

    return (
        <PageTransition className={styles.container}>
            <PageHeader title={title} subtitle={subtitle} latin="Writing" hue={6} />

            {view.papers.length > 0 && (
                <DocSection
                    className={`${styles.section} ${styles.paperSection}`}
                    leading={
                        <BadgeWall
                            docs={publicDocs}
                            selectedPublisher={view.selectedPublisher}
                            onSelectPublisher={view.setSelectedPublisher}
                        />
                    }
                    heading={showHeadings && <><BookOpen size={20} />{t('Academic Papers')}</>}
                >
                    <div className={styles.grid}>
                        {view.papers.map(doc => (
                            <PaperCard
                                key={doc.id}
                                doc={doc}
                                abstractExpanded={view.isAbstractExpanded(doc.id)}
                                onToggleAbstract={view.toggleAbstract}
                                onOpenUrl={view.openUrl}
                                onOpenDoc={view.openDoc}
                            />
                        ))}
                    </div>
                </DocSection>
            )}

            {view.lectures.length > 0 && (
                <DocSection
                    className={`${styles.section} ${styles.paperSection} ${styles.lectureSection}`}
                    heading={showHeadings && <><Mic size={20} />{t('Lectures & Writing')}</>}
                    headingClassName={styles.lectureSectionTitle}
                >
                    <div className={styles.grid}>
                        {view.lectures.map(doc => (
                            <LectureCard
                                key={doc.id}
                                doc={doc}
                                abstractExpanded={view.isAbstractExpanded(doc.id)}
                                onToggleAbstract={view.toggleAbstract}
                                onOpenUrl={view.openUrl}
                            />
                        ))}
                    </div>
                </DocSection>
            )}

            <DocSection
                className={`${styles.section} ${styles.gddSection}`}
                heading={showHeadings && <><FileText size={20} />{t('Past Paper Work Examples')}</>}
            >
                <div className={styles.gddGroups}>
                    {GDD_TYPE_ORDER.map(type => {
                        const items = view.gddsByType[type];
                        if (!items) return null;
                        return (
                            <CategorySection
                                key={type}
                                type={type}
                                count={items.length}
                                expanded={view.isCategoryExpanded(type)}
                                onToggle={view.toggleCategory}
                            >
                                {items.map(doc => (
                                    <GddCard
                                        key={doc.id}
                                        doc={doc}
                                        abstractExpanded={view.isAbstractExpanded(doc.id)}
                                        onToggleAbstract={view.toggleAbstract}
                                        onOpenDoc={view.openDoc}
                                    />
                                ))}
                            </CategorySection>
                        );
                    })}
                </div>
            </DocSection>

            {view.preview && (
                <PdfModal onClose={view.closePreview} url={view.preview.url} title={view.preview.title} />
            )}
        </PageTransition>
    );
};

export default Documents;
