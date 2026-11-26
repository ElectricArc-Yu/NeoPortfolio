import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading, { type Hue } from './SectionHeading';

interface PageHeaderProps {
    title: string;
    subtitle: string;
    /** Italic Latin label above the title. */
    latin?: string;
    hue?: Hue;
    /** Kept for existing call sites; page headers now share one style. */
    styles?: { readonly [key: string]: string };
}

/** Page title + subtitle at the top of content pages, in the shared heading style. */
const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, latin, hue }) => (
    <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <SectionHeading level={1} title={title} latin={latin} hue={hue} subtitle={subtitle} />
    </motion.header>
);

export default PageHeader;
