import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { PREPARING_LANGUAGES, findLanguage } from '@/i18n/languages';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import BaseModal from '@/shared/ui/BaseModal';
import styles from './RailControls.module.css';

/** Language button at the bottom of the rail; its list opens upward as a drawer. */
const LanguageSwitch: React.FC = () => {
    const { language, setLanguage, supportedLanguages } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [notice, setNotice] = useState<string | null>(null);
    const ref = useRef<HTMLDivElement>(null);

    const close = useCallback(() => setIsOpen(false), []);
    useClickOutside(ref, close, isOpen);

    if (supportedLanguages.length <= 1) return null;
    const current = supportedLanguages.find(l => l.code === language);

    return (
        <div className={styles.drawerAnchor} ref={ref}>
            <AnimatePresence>
                {isOpen && (
                    <motion.ul
                        className={styles.drawer}
                        role="listbox"
                        aria-label="Language"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                    >
                        {supportedLanguages.map(lang => (
                            <li key={lang.code}>
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={language === lang.code}
                                    className={`${styles.drawerItem} ${language === lang.code ? styles.drawerItemActive : ''}`}
                                    onClick={() => {
                                        if (lang.code in PREPARING_LANGUAGES) setNotice(lang.code);
                                        else setLanguage(lang.code);
                                        setIsOpen(false);
                                    }}
                                >
                                    <span>{lang.label}</span>
                                    {language === lang.code && <Check size={14} />}
                                </button>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
            <button
                type="button"
                className={`${styles.control} ${isOpen ? styles.controlOn : ''}`}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(o => !o)}
            >
                <Globe size={16} />
                <span>{current?.label ?? language}</span>
            </button>
            {notice && (
                <BaseModal
                    noHeader
                    onClose={() => setNotice(null)}
                    className={styles.notice}
                    overlayClassName={styles.noticeOverlay}
                    lockBodyScroll={false}
                >
                    <div lang={findLanguage(notice)?.htmlLang} className={styles.noticeBody}>
                        <p>{PREPARING_LANGUAGES[notice].message}</p>
                        <button type="button" className={styles.noticeButton} onClick={() => setNotice(null)} autoFocus>
                            {PREPARING_LANGUAGES[notice].ok}
                        </button>
                    </div>
                </BaseModal>
            )}
        </div>
    );
};

export default LanguageSwitch;
