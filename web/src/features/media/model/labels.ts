/**
 * Styled-label convention used in media data: a label prefixed with `%X%`
 * (case-insensitive) is rendered with colour X and the prefix stripped.
 *   R red · P purple · G green · Y gold · B blue · K pink · O orange
 */
export type LabelTone = 'red' | 'purple' | 'green' | 'gold' | 'blue' | 'pink' | 'orange';

const TONE_CODES: Record<string, LabelTone> = {
    R: 'red',
    P: 'purple',
    G: 'green',
    Y: 'gold',
    B: 'blue',
    K: 'pink',
    O: 'orange',
};

export interface StyledLabel {
    text: string;
    tone: LabelTone | null;
}

export function parseStyledLabel(label: string): StyledLabel {
    const match = /^%([A-Z])%/i.exec(label);
    const tone = match ? TONE_CODES[match[1].toUpperCase()] : undefined;
    return tone ? { text: label.substring(3), tone } : { text: label, tone: null };
}

/** Badge texts that are UI words (translated via `t`) rather than literal data. */
const TRANSLATABLE_BADGES = ['Video', 'Article', 'Podcast', 'Chinese', 'English'];

export const isTranslatableBadge = (text: string): boolean => TRANSLATABLE_BADGES.includes(text);
