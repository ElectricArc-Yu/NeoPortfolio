import type { ServiceItem } from '@/content';

type Translate = (key: string) => string;

/** Markdown links `[text](url)` → `<a href="url">text</a>`. */
export const formatCtaText = (text: string): string =>
    text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

/** Markdown bold `**x**` → `<strong>`, newlines → `<br />`. */
export const formatMarkdown = (text: string): string =>
    text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />');

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** `YYYY.MM[.DD]` → "Mar 5, 2026" (EN) or "2026年3月5日" (others). Unparseable input is returned as-is. */
export function formatStatusDate(part: string, language: string): string {
    const [y, mStr, dStr] = part.trim().split('.');
    const m = mStr ? parseInt(mStr) : null;
    const d = dStr ? parseInt(dStr) : null;

    if (language === 'EN') {
        if (y && m && d) return `${MONTHS[m - 1]} ${d}, ${y}`;
        if (y && m) return `${MONTHS[m - 1]} ${y}`;
        return part;
    }

    if (y && m && d) return `${y}年${m}月${d}日`;
    if (y && m) return `${y}年${m}月`;
    return part;
}

/** `start-end` → suspension notice; a single date → service start notice. */
export function formatServiceStatus(status: string, language: string, t: Translate): string {
    if (status.includes('-')) {
        const [start, end] = status.split('-');
        return t('Service Suspend Pattern')
            .replace('{start}', formatStatusDate(start, language))
            .replace('{end}', formatStatusDate(end, language));
    }
    return t('Service Start Pattern').replace('{date}', formatStatusDate(status, language));
}

/** Highest `showPriority` first; does not mutate the input. */
export const sortServices = (items: ServiceItem[]): ServiceItem[] =>
    [...items].sort((a, b) => b.showPriority - a.showPriority);

export function buildMailto(email: string, subject: string, body: string): string {
    return `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
}
