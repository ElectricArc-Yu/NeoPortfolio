import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Gamepad2, Github, Linkedin, Phone } from 'lucide-react';
import { fadeInUp } from '@/shared/lib/variants';
import styles from '../Resume.module.css';

interface ResumeHeaderProps {
    title: string;
    subtitle: string;
    about?: string;
    phone?: string;
    /** Profile links (Steam, GitHub, LinkedIn, ...). The email is reached through the Contact Me button. */
    links?: { label: string; url: string }[];
    /** Rendered next to the subtitle (the export menu). */
    actions?: React.ReactNode;
}

/** The icon comes from the link's site, so the label can be anything (a username, a display name). */
function linkIcon(url: string): React.ReactNode {
    if (/github\.com/i.test(url)) return <Github size={16} aria-label="GitHub" />;
    if (/linkedin\.com/i.test(url)) return <Linkedin size={16} aria-label="LinkedIn" />;
    if (/steamcommunity\.com|steampowered\.com/i.test(url)) return <Gamepad2 size={16} aria-label="Steam" />;
    return <ExternalLink size={16} />;
}

const ResumeHeader: React.FC<ResumeHeaderProps> = ({ title, subtitle, about, phone, links = [], actions }) => (
    <motion.header className={styles.header} variants={fadeInUp} initial="hidden" animate="visible">
        <h1 className={styles.name}>{title}</h1>
        <div className={styles.subtitleRow}>
            <p className={styles.subtitle}>{subtitle}</p>
            {actions}
        </div>
        <p className={styles.about}>{about}</p>
        <div className={styles.contactInfo}>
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
