import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from '@/shared/ui/BackToTop';
import { usePageMeta } from './usePageMeta';
import styles from './Layout.module.css';

const Layout: React.FC = () => {
    const { pathname } = useLocation();
    usePageMeta();

    return (
        <div className={styles.container}>
            <Navbar />
            <main className={styles.main}>
                <AnimatePresence mode="wait">
                    <div key={pathname}>
                        <Outlet />
                    </div>
                </AnimatePresence>
            </main>
            <Footer />
            <BackToTop />
        </div>
    );
};

export default Layout;
