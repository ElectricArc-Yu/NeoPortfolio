/** Discourages casual copying: disables the context menu, copy events and Ctrl/Cmd+C. */
export function installCopyGuard() {
    window.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('copy', e => e.preventDefault());
    window.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') e.preventDefault();
    });
}
