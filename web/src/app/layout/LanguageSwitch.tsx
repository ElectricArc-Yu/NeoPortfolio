import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import styles from './RailControls.module.css';

/** Language button at the bottom of the rail; its list opens upward as a drawer. */
const LanguageSwitch: React.FC = () => {
    const { language, setLanguage, supportedLanguages } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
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
                                        setLanguage(lang.code);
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
        </div>
    );
};

export default LanguageSwitch;
