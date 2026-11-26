import React, { useEffect, useState } from 'react';
import { Glasses } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './RailControls.module.css';

const STORAGE_KEY = 'contrast';

function readSaved(): boolean {
    try {
        return localStorage.getItem(STORAGE_KEY) === 'high';
    } catch {
        return false;
    }
}

/** Glasses button: switches the whole site to high-contrast text (see `[data-contrast='high']` in index.css). */
const ContrastToggle: React.FC = () => {
    const { t } = useLanguage();
    const [high, setHigh] = useState(readSaved);

    useEffect(() => {
        const root = document.documentElement;
        if (high) root.dataset.contrast = 'high';
        else delete root.dataset.contrast;
        try {
            localStorage.setItem(STORAGE_KEY, high ? 'high' : 'normal');
        } catch {
            // Storage unavailable: the setting just won't persist.
        }
    }, [high]);

    const label = t('High Contrast');
    return (
        <button
            type="button"
            className={`${styles.control} ${styles.iconOnly} ${high ? styles.controlOn : ''}`}
            aria-pressed={high}
            aria-label={label}
            title={label}
            onClick={() => setHigh(h => !h)}
        >
            <Glasses size={18} />
        </button>
    );
};

export default ContrastToggle;
