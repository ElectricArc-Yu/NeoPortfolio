import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import LanguageSwitch from './LanguageSwitch';
import ContrastToggle from './ContrastToggle';
import StatusBadge from './StatusBadge';
import { useLanguage } from '@/i18n/LanguageContext';
import { enabledRoutes } from '../routes';

const navRoutes = enabledRoutes.filter(r => r.nav);

/**
 * Fixed left rail on wide screens; a top bar with a "Menu" pill that opens a sheet on narrow ones.
 * The current page's item is highlighted, and the highlight slides to the new item on navigation.
 */
const Navbar: React.FC = () => {
    const { t } = useLanguage();
    const { pathname } = useLocation();
    // The sheet is open for the page it was opened on, so navigating closes it.
    const [openOn, setOpenOn] = useState<string | null>(null);
    const open = openOn === pathname;

    return (
        <header className={`${styles.rail} ${open ? styles.open : ''}`}>
            <div className={styles.topRow}>
                <NavLink to="/" className={styles.brand}>Portfolio</NavLink>
                <button
                    type="button"
                    className={styles.menuButton}
                    aria-expanded={open}
                    aria-controls="site-nav"
                    onClick={() => setOpenOn(open ? null : pathname)}
                >
                    {open ? <X size={16} /> : <Menu size={16} />}
                    <span>Menu</span>
                </button>
            </div>

            <div className={styles.status}><StatusBadge /></div>

            <nav id="site-nav" className={styles.links} aria-label="Main">
                {navRoutes.map(({ key, path, nav }, i) => (
                    <NavLink
                        key={key}
                        to={`/${path}`}
                        end={path === ''}
                        className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                        style={{ '--item-hue': `var(--hue-${(i % 6) + 1})` } as React.CSSProperties}
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.span
                                        layoutId="rail-highlight"
                                        className={styles.highlight}
                                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                                    />
                                )}
                                <span className={styles.tick} aria-hidden="true" />
                                <span className={styles.label}>{t(nav!.labelKey)}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className={styles.controls}>
                <LanguageSwitch />
                <ContrastToggle />
            </div>
        </header>
    );
};

export default Navbar;
