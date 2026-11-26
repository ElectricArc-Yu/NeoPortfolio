import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI_CONSTANTS } from '@/shared/lib/uiConstants';
import styles from './BackToTop.module.css';

/** Floating bottom-right button, shown once the page has scrolled past 1.1 screens. */
const BackToTop: React.FC = () => {
    const { t } = useLanguage();
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
        const update = () => setIsVisible(window.scrollY > window.innerHeight * UI_CONSTANTS.BACK_TO_TOP_SCREENS);
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    const scrollToTop = () => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    return (
        <button
            type="button"
            className={`${styles.backToTop} ${isVisible ? styles.visible : ''}`}
            onClick={scrollToTop}
            aria-label={t('Back to Top')}
            title={t('Back to Top')}
            tabIndex={isVisible ? 0 : -1}
        >
            <ArrowUp size={20} />
        </button>
    );
};

export default BackToTop;
