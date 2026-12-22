import { createContext, useContext } from 'react';
import { DEFAULT_LANGUAGE, LANGUAGES, findLanguage, isPreparing, type Language } from './languages';

export type { Language } from './languages';

export const STORAGE_KEY = 'pref-lang';

export interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    /** Look up a UI string; returns the key itself when missing. */
    t: (key: string) => string;
    supportedLanguages: { code: string; label: string }[];
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const readStored = (): string | null => {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
};

/** Stored preference → browser language → default. */
export const detectInitialLanguage = (): Language => {
    const stored = readStored();
    if (stored && findLanguage(stored) && !isPreparing(stored)) return stored;

    const browserLang = navigator.language.toLowerCase();
    const match = LANGUAGES.find(l => !isPreparing(l.code) && l.browserPrefixes.some(p => browserLang.startsWith(p)));
    return match ? match.code : DEFAULT_LANGUAGE;
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
