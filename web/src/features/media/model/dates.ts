/** True when `dateStr` (YYYY.MM.DD or YYYY-MM-DD) is later than `now`. Empty → false. */
export function isFutureDate(dateStr: string | undefined, now: Date = new Date()): boolean {
    if (!dateStr) return false;
    return new Date(dateStr.replace(/\./g, '-')) > now;
}

/** Hostname without a `www.` prefix, or 'Link' when the URL can't be parsed. */
export function getDomain(url: string): string {
    try {
        return new URL(url).hostname.replace('www.', '');
    } catch {
        return 'Link';
    }
}
