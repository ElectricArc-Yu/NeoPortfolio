import React, { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGUAGES, findLanguage, isPreparing, type Language } from './languages';
import { LanguageContext, STORAGE_KEY, detectInitialLanguage, type LanguageContextType } from './LanguageContext';

const supportedLanguages = LANGUAGES.map(({ code, label }) => ({ code, label }));

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(detectInitialLanguage);

    const setLanguage = useCallback((lang: Language) => {
        if (!findLanguage(lang) || isPreparing(lang)) return;
        setLanguageState(lang);
        try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* storage unavailable */ }
    }, []);

    useEffect(() => {
        document.documentElement.lang = findLanguage(language)?.htmlLang ?? 'en';
    }, [language]);

    const value = useMemo<LanguageContextType>(() => {
        const messages: Record<string, string> = findLanguage(language)?.messages ?? {};
        return { language, setLanguage, t: (key: string) => messages[key] || key, supportedLanguages };
    }, [language, setLanguage]);

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
