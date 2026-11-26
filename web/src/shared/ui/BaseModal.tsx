import React, { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import styles from './BaseModal.module.css';
import classNames from 'classnames';

interface BaseModalProps {
    title?: string;
    onClose: () => void;
    children: React.ReactNode;
    showCloseButton?: boolean;
    floatingCloseButton?: boolean;
    headerContent?: React.ReactNode;
    noHeader?: boolean;
    className?: string; // Modal container class override
    overlayClassName?: string; // Overlay class override
    contentClassName?: string; // Content container class override
    lockBodyScroll?: boolean;
}

const BaseModal: React.FC<BaseModalProps> = ({
    title,
    onClose,
    children,
    showCloseButton = true,
    floatingCloseButton = false,
    headerContent,
    noHeader = false,
    className,
    overlayClassName,
    contentClassName,
    lockBodyScroll = true,
}) => {
    // Handle keyboard events (Global)
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
    }, [onClose]);

    // Body scroll lock and event listener
    useEffect(() => {
        if (lockBodyScroll) {
            document.body.style.overflow = 'hidden';
        }
        globalThis.addEventListener('keydown', handleKeyDown);

        return () => {
            if (lockBodyScroll) {
                document.body.style.overflow = 'unset';
            }
            globalThis.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown, lockBodyScroll]);

    // Rendered into <body>: page wrappers are transformed, which would pin a fixed overlay to the page instead of the viewport.
    return createPortal(
        <div
            className={classNames(styles.container, overlayClassName)}
        >
            {/* Backdrop as a button for semantic correctness */}
            <button
                type="button"
                className={styles.backdrop}
                onClick={onClose}
                aria-label="Close modal overlay"
                tabIndex={-1} // Remove from tab order, users should use ESC or the close button
            />

            {floatingCloseButton && (
                <button
                    className={styles.floatingClose}
                    onClick={onClose}
                    title="Close"
                    aria-label="Close modal"
                >
                    <X size={32} />
                </button>
            )}

            <dialog
                className={classNames(styles.modal, className)}
                open
                aria-label={title}
            >
                {!noHeader && (
                    <div className={styles.header}>
                        {title && <h3 className={styles.title}>{title}</h3>}
                        {headerContent}
                        {showCloseButton && (
                            <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
                                <X size={24} />
                            </button>
                        )}
                    </div>
                )}

                <div className={classNames(styles.content, contentClassName)}>
                    {children}
                </div>
            </dialog>
        </div>,
        document.body,
    );
};

export default BaseModal;
