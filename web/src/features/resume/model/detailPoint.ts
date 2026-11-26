/** Splits "Label: text" (ASCII or full-width colon) into a badge and its text; null when there is no label. */
export function splitDetailPoint(point: string): { badge: string; text: string } | null {
    const match = point.match(/^(.*?)[：:](.*)$/);
    return match ? { badge: match[1].trim(), text: match[2].trim() } : null;
}
