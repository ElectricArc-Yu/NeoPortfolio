import type { LabelTone } from '../model/labels';
import styles from '../Media.module.css';

/** CSS module classes for each `%X%` label tone. */
export const badgeToneClass: Record<LabelTone, string> = {
    red: styles.redBadge,
    purple: styles.purpleBadge,
    green: styles.greenBadge,
    gold: styles.goldBadge,
    blue: styles.blueBadge,
    pink: styles.pinkBadge,
    orange: styles.orangeBadge,
};

export const linkToneClass: Record<LabelTone, string> = {
    red: styles.redLink,
    purple: styles.purpleLink,
    green: styles.greenLink,
    gold: styles.goldLink,
    blue: styles.blueLink,
    pink: styles.pinkLink,
    orange: styles.orangeLink,
};
