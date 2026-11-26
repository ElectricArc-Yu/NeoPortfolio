import { useEffect, type RefObject } from 'react';

/** Calls `onOutside` on mousedown outside `ref` while `active` is true. */
export function useClickOutside(ref: RefObject<HTMLElement | null>, onOutside: () => void, active = true) {
    useEffect(() => {
        if (!active) return;
        const handle = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) onOutside();
        };
        document.addEventListener('mousedown', handle);
        return () => document.removeEventListener('mousedown', handle);
    }, [ref, onOutside, active]);
}
