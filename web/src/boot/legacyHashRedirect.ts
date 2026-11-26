/**
 * The site used HashRouter (`/#/project/x`). Rewrite old links to clean paths
 * before the router mounts, so shared URLs keep working.
 */
export function redirectLegacyHashUrl() {
    const { hash } = window.location;
    if (hash.startsWith('#/')) {
        window.history.replaceState(null, '', hash.slice(1));
    }
}
