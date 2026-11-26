import { describe, it, expect } from 'vitest';
import { getAssetPath } from '@/shared/lib/assetPath';
import { getLocalizedValue, resolveOriginalLang, resolveLength } from '@/i18n/localize';
import { formatTitle } from '@/app/layout/usePageMeta';
import { getRoleCategory } from '@/shared/lib/roles';

describe('Asset Utilities', () => {
    it('getAssetPath should return empty string for empty input', () => {
        expect(getAssetPath('')).toBe('');
    });

    it('getAssetPath should return absolute URLs as-is', () => {
        expect(getAssetPath('https://example.com/img.png')).toBe('https://example.com/img.png');
        expect(getAssetPath('data:image/png;base64,123')).toBe('data:image/png;base64,123');
    });

    it('getAssetPath should use BASE_URL from import.meta.env', () => {
        // Since we can't easily change import.meta.env at runtime after assetPath is loaded,
        // we check the logic against the default '/' or actual value.
        // In Vitest, BASE_URL defaults to '/'
        const result = getAssetPath('images/test.png');
        expect(result).toMatch(/\/images\/test\.png/);
    });
});

describe('I18n Utilities', () => {
    describe('getLocalizedValue', () => {
        it('should return undefined for undefined input', () => {
            expect(getLocalizedValue(undefined, 'EN')).toBeUndefined();
        });

        it('should return the value for the requested language', () => {
            const obj = { EN: 'Hello', CN: '你好' };
            expect(getLocalizedValue(obj, 'CN')).toBe('你好');
        });

        it('should fall back to EN if requested language is missing', () => {
            const obj = { EN: 'Hello' };
            expect(getLocalizedValue(obj, 'JA')).toBe('Hello');
        });

        it('should fall back to CN if EN is missing', () => {
            const obj = { CN: '你好' };
            expect(getLocalizedValue(obj, 'JA')).toBe('你好');
        });

        it('should fall back to the first available key if all specific fallbacks are missing', () => {
            const obj: Record<string, string> = { JA: 'こんにちは' };
            expect(getLocalizedValue(obj, 'FR')).toBe('こんにちは');
        });

        it('should return undefined for empty object', () => {
            expect(getLocalizedValue({}, 'EN')).toBeUndefined();
        });
    });

    describe('formatTitle', () => {
        it('formats GlobalPage and PageGlobal', () => {
            expect(formatTitle('My Portfolio', 'Home', 'GlobalPage')).toBe('My Portfolio | Home');
            expect(formatTitle('My Portfolio', 'Home', 'PageGlobal')).toBe('Home | My Portfolio');
        });

        it('returns the global title when there is no page title', () => {
            expect(formatTitle('My Portfolio', undefined, 'GlobalPage')).toBe('My Portfolio');
        });

        it('honours GlobalOnly and PageOnly', () => {
            expect(formatTitle('My Portfolio', 'Home', 'GlobalOnly')).toBe('My Portfolio');
            expect(formatTitle('My Portfolio', 'Home', 'PageOnly')).toBe('Home');
        });
    });

    describe('resolveOriginalLang', () => {
        const t = (k: string) => ({ 'lang.KR': 'Korean' } as Record<string, string>)[k] ?? k;
        it('maps a code shorthand through lang.<CODE> keys', () => {
            expect(resolveOriginalLang('kr', 'EN', t)).toBe('Korean');
        });
        it('returns unknown codes unchanged', () => {
            expect(resolveOriginalLang('XX', 'EN', t)).toBe('XX');
        });
        it('resolves a Localized object', () => {
            expect(resolveOriginalLang({ EN: 'English', CN: '英文' }, 'CN', t)).toBe('英文');
        });
    });

    describe('resolveLength', () => {
        it('generates page counts per language', () => {
            expect(resolveLength('8', 'CN')).toBe('8页');
            expect(resolveLength('1', 'EN')).toBe('1 Page');
            expect(resolveLength('8', 'JA')).toBe('8ページ');
        });
        it('returns free text unchanged', () => {
            expect(resolveLength('45 min', 'EN')).toBe('45 min');
        });
    });
});

describe('Project Utilities', () => {
    it('getRoleCategory should categorize design roles', () => {
        expect(getRoleCategory('Game Designer')).toBe('Design');
        expect(getRoleCategory('Producer')).toBe('Design');
        expect(getRoleCategory('Consultant')).toBe('Design');
        expect(getRoleCategory('Creative Lead')).toBe('Design');
        expect(getRoleCategory('Writer')).toBe('Design');
        expect(getRoleCategory('关卡策划')).toBe('Design');
    });

    it('getRoleCategory should categorize program roles', () => {
        expect(getRoleCategory('Lead Programmer')).toBe('Program');
        expect(getRoleCategory('Unity Developer')).toBe('Program');
        expect(getRoleCategory('Software Engineer')).toBe('Program');
        expect(getRoleCategory('程序开发')).toBe('Program');
    });

    it('getRoleCategory should categorize creator/management/research roles', () => {
        expect(getRoleCategory('Researcher')).toBe('Creator');
        expect(getRoleCategory('Content Creator')).toBe('Creator');
        expect(getRoleCategory('Project Management')).toBe('Creator');
        expect(getRoleCategory('创造者')).toBe('Creator');
    });

    it('getRoleCategory should return Other for unknown roles', () => {
        expect(getRoleCategory('Artist')).toBe('Other');
        expect(getRoleCategory('Musician')).toBe('Other');
    });
});
