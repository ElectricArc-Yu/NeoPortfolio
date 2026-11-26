/** `mailto:` link with an encoded subject and body. */
export const buildContactMailto = (email: string, subject: string, body: string): string =>
    `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
