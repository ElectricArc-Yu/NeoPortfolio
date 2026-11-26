import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Definition } from '../model/definitions';
import styles from './DefinitionLayer.module.css';

interface DefinitionLayerProps {
    defs: Record<string, Definition>;
    className?: string;
    children: React.ReactNode;
}

interface Open {
    def: Definition;
    rect: DOMRect;
}

const GAP = 8;
const MARGIN = 8;

/**
 * Wraps a figure: any descendant with `data-def="<key>"` shows that definition in a small popover
 * on hover, focus, or tap. Delegated, so it also works inside MathML injected as HTML.
 */
const DefinitionLayer: React.FC<DefinitionLayerProps> = ({ defs, className, children }) => {
    const [open, setOpen] = useState<Open | null>(null);
    const tipRef = useRef<HTMLDivElement>(null);
    const activeRef = useRef<Element | null>(null);

    const show = useCallback((target: EventTarget | null) => {
        const el = target instanceof Element ? target.closest('[data-def]') : null;
        if (el === activeRef.current) return;
        activeRef.current?.removeAttribute('data-active');
        activeRef.current = el;
        const def = el ? defs[el.getAttribute('data-def') ?? ''] : undefined;
        if (!el || !def) {
            setOpen(null);
            return;
        }
        el.setAttribute('data-active', '');
        setOpen({ def, rect: el.getBoundingClientRect() });
    }, [defs]);

    const hide = useCallback(() => {
        activeRef.current?.removeAttribute('data-active');
        activeRef.current = null;
        setOpen(null);
    }, []);

    // Place below the term, or above it when there is no room; keep it inside the viewport.
    // Written straight to the element: it is measured first, so it cannot be placed during render.
    useLayoutEffect(() => {
        const el = tipRef.current;
        if (!open || !el) return;
        const tip = el.getBoundingClientRect();
        const { rect } = open;
        const left = Math.min(Math.max(rect.left + rect.width / 2 - tip.width / 2, MARGIN), window.innerWidth - tip.width - MARGIN);
        const below = rect.bottom + GAP;
        const top = below + tip.height > window.innerHeight - MARGIN ? Math.max(rect.top - GAP - tip.height, MARGIN) : below;
        el.style.left = `${left}px`;
        el.style.top = `${top}px`;
        el.style.visibility = 'visible';
    }, [open]);

    useEffect(() => {
        if (!open) return;
        window.addEventListener('scroll', hide, true);
        window.addEventListener('resize', hide);
        return () => {
            window.removeEventListener('scroll', hide, true);
            window.removeEventListener('resize', hide);
        };
    }, [open, hide]);

    return (
        <div
            className={className}
            onPointerOver={e => show(e.target)}
            onPointerLeave={hide}
            onFocus={e => show(e.target)}
            onBlur={hide}
            onKeyDown={e => e.key === 'Escape' && hide()}
        >
            {children}
            {open && createPortal(
                <div
                    ref={tipRef}
                    role="tooltip"
                    className={styles.tip}
                    style={{ left: 0, top: 0, visibility: 'hidden' }}
                    lang="en"
                >
                    {open.def.tag && <span className={styles.tag}>{open.def.tag}</span>}
                    <strong className={styles.title}>{open.def.title}</strong>
                    <p className={styles.body}>{open.def.body}</p>
                </div>,
                document.body,
            )}
        </div>
    );
};

export default DefinitionLayer;
