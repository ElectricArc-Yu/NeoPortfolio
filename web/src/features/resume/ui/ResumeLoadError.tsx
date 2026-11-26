import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import styles from '../Resume.module.css';

interface ResumeLoadErrorProps {
    title: string;
    message: string;
    retryLabel: string;
    onRetry: () => void;
}

const ResumeLoadError: React.FC<ResumeLoadErrorProps> = ({ title, message, retryLabel, onRetry }) => (
    <div className={styles.errorContainer}>
        <div className={styles.errorContent}>
            <AlertCircle size={48} className={styles.errorIcon} />
            <h2>{title}</h2>
            <p>{message}</p>
            <button onClick={onRetry} className={styles.retryButton}><RefreshCw size={16} /> {retryLabel}</button>
        </div>
    </div>
);

export default ResumeLoadError;
