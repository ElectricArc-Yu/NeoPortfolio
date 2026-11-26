import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { fadeInUp } from '@/shared/lib/variants';
import styles from '../Resume.module.css';

interface ResumeHeaderProps {
    title: string;
    subtitle: string;
    about?: string;
    email: string;
    phone?: string;
    /** Rendered next to the subtitle (the export menu). */
    actions?: React.ReactNode;
}

const ResumeHeader: React.FC<ResumeHeaderProps> = ({ title, subtitle, about, email, phone, actions }) => (
    <motion.header className={styles.header} variants={fadeInUp} initial="hidden" animate="visible">
        <h1 className={styles.name}>{title}</h1>
        <div className={styles.subtitleRow}>
            <p className={styles.subtitle}>{subtitle}</p>
            {actions}
        </div>
        <p className={styles.about}>{about}</p>
        <div className={styles.contactInfo}>
            <div className={styles.contactItem}><Mail size={16} /><a href={`mailto:${email}`}>{email}</a></div>
            {phone && <div className={styles.contactItem}><Phone size={16} />{phone}</div>}
        </div>
    </motion.header>
);

export default ResumeHeader;
