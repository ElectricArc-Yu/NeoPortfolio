import React, { useEffect, type ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import BootScreen from './BootScreen';
import { useBootSequence } from './useBootSequence';

/** Fades out the static HTML loader from index.html once React has painted. */
function removeInstantLoader() {
    const loader = document.getElementById('instant-loader');
    if (!loader) return;
    loader.classList.add('fade-out');
    setTimeout(() => {
        loader.remove();
        document.getElementById('instant-loader-styles')?.remove();
    }, 300);
}

/**
 * Load order: static HTML loader → BootScreen (ordered preload) → site.
 * Children render immediately but hidden, so pages mount while assets preload.
 */
const BootGate: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { phase, progress, status, logs } = useBootSequence();
    const revealed = phase === 'done';

    useEffect(() => {
        const timer = setTimeout(removeInstantLoader, 50);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <AnimatePresence>
                {!revealed && <BootScreen key="boot" progress={progress} status={status} logs={logs} />}
            </AnimatePresence>
            <div
                aria-hidden={!revealed}
                style={{ visibility: revealed ? 'visible' : 'hidden', opacity: revealed ? 1 : 0, transition: 'opacity 0.3s ease-out' }}
            >
                {children}
            </div>
        </>
    );
};

export default BootGate;
