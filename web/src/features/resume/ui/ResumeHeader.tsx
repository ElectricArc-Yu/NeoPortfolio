import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { fadeInUp } from '@/shared/lib/variants';
import styles from '../Resume.module.css';

interface ResumeHeaderProps {
    title: string;
    subtitle: string;
    about?: string;
    email: string;
    phone?: string;
    /** Profile links (GitHub, LinkedIn, ...). */
    links?: { label: string; url: string }[];
    /** Rendered next to the subtitle (the export menu). */
    actions?: React.ReactNode;
}

/** The icon comes from the link's site, so the label can be anything (a username, a display name). */
function linkIcon(url: string): React.ReactNode {
    if (/github\.com/i.test(url)) return <Github size={16} aria-label="GitHub" />;
    if (/linkedin\.com/i.test(url)) return <Linkedin size={16} aria-label="LinkedIn" />;
    return <ExternalLink size={16} />;
}

const ResumeHeader: React.FC<ResumeHeaderProps> = ({ title, subtitle, about, email, phone, links = [], actions }) => (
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
            {links.map(link => (
                <div key={link.url} className={styles.contactItem}>
                    {linkIcon(link.url)}
                    <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
                </div>
            ))}
        </div>
    </motion.header>
);

export default ResumeHeader;
