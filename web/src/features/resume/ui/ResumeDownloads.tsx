import React from 'react';
import { Briefcase, Mail } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { site } from '@/config/site';
import { createExportTranslator, downloadResumeHtml } from '../export';
import styles from './ResumeDownloads.module.css';

/** The resume download (generated in the current site language) and a contact button. */
const ResumeDownloads: React.FC = () => {
    const { language, t } = useLanguage();

    const downloadProfessional = () => {
        downloadResumeHtml({ mode: 'professional', language, t: createExportTranslator(language) });
    };

    return (
        <div className={styles.downloads} role="group" aria-label={t('Download Resume')}>
            <button type="button" className={styles.button} onClick={downloadProfessional}>
                <Briefcase size={16} />
                {t('Download Professional')}
            </button>
            <a className={`${styles.button} ${styles.contact}`} href={`mailto:${site.contact.email}`}>
                <Mail size={16} />
                {t('Contact Me')}
            </a>
        </div>
    );
};

export default ResumeDownloads;
