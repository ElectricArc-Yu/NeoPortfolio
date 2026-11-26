import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { getAssetPath } from '@/shared/lib/assetPath';
import { createExportTranslator, downloadResumeHtml } from '../export';
import styles from './ResumeDownloads.module.css';

/** The one-page academic CV, built from docs/cv/academic-cv.tex (English only). */
const ACADEMIC_CV_URL = '/assets/docs/YuChenhaoran_AcademicCV.pdf';

/**
 * Two download buttons: the academic CV (a fixed PDF) and the professional resume,
 * generated in the current site language.
 */
const ResumeDownloads: React.FC = () => {
    const { language, t } = useLanguage();

    const downloadProfessional = () => {
        downloadResumeHtml({ mode: 'professional', language, t: createExportTranslator(language) });
    };

    return (
        <div className={styles.downloads} role="group" aria-label={t('Download Resume')}>
            <a className={styles.button} href={getAssetPath(ACADEMIC_CV_URL)} download>
                <GraduationCap size={16} />
                {t('Download Academic')}
            </a>
            <button type="button" className={styles.button} onClick={downloadProfessional}>
                <Briefcase size={16} />
                {t('Download Professional')}
            </button>
        </div>
    );
};

export default ResumeDownloads;
