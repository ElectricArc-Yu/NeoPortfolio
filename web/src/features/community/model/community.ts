/** Address that receives guild applications. */
export const GUILD_EMAIL = 'waitlist@prelude.games';

const APPLICATION_SUBJECT = '[Guild Application]';

export const buildApplicationMailto = (email: string = GUILD_EMAIL): string =>
    `mailto:${email}?subject=${APPLICATION_SUBJECT}`;
