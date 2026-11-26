import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './ResumeErrorBoundary.module.css';

export interface ResumeErrorFallbackProps {
    error: Error | null;
    errorInfo: React.ErrorInfo | null;
    onRetry: () => void;
}

const ResumeErrorFallback: React.FC<ResumeErrorFallbackProps> = ({ error, errorInfo, onRetry }) => {
    const { t } = useLanguage();
    return (
        <div className={styles.errorContainer}>
            <div className={styles.errorContent}>
                <AlertCircle className={styles.errorIcon} size={48} />
                <h2 className={styles.errorTitle}>{t('resume.error.title')}</h2>
                <p className={styles.errorMessage}>
                    {t('resume.error.message')}
                </p>
                {error && (
                    <details className={styles.errorDetails}>
                        <summary>{t('resume.error.details')}</summary>
                        <pre className={styles.errorStack}>
                            {error.toString()}
                            {errorInfo?.componentStack}
                        </pre>
                    </details>
                )}
                <button
                    className={styles.retryButton}
                    onClick={onRetry}
                >
                    <RefreshCw size={16} />
                    {t('resume.error.retry')}
                </button>
            </div>
        </div>
    );
};

export default ResumeErrorFallback;
