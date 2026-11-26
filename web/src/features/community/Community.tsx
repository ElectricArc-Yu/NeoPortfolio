import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { guildData } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import { fadeInUp, staggerContainer } from '@/shared/lib/variants';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import { GUILD_EMAIL, buildApplicationMailto } from './model/community';
import CovenantList from './ui/CovenantList';
import GuildIcon from './ui/GuildIcon';
import styles from './Community.module.css';

const Community: React.FC = () => {
    const { l } = useLocalized();
    const { title, subtitle } = usePageText('community');

    return (
        <PageTransition className={styles.communityContainer}>
            <PageHeader title={title} subtitle={subtitle} latin="Community" hue={4} />

            {/* Part 1: Core Content Tags */}
            <motion.section
                className={styles.coreValuesRow}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                {guildData.coreValues.map((item, index) => (
                    <motion.div variants={fadeInUp} key={index} className={styles.coreValueItem}>
                        <span className={styles.coreValueIcon}>
                            <GuildIcon name={item.iconName} size={20} />
                        </span>
                        <span className={styles.coreValueTitle}>{l(item.title)}</span>
                    </motion.div>
                ))}
            </motion.section>

            {/* Part 2: Detailed Convention */}
            <motion.section
                className={styles.covenantSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className={styles.covenantTitle}>{l(guildData.covenantTitle)}</h2>
                <CovenantList items={guildData.covenantItems} />
            </motion.section>

            {/* Part 3: Guild Principles / Values */}
            <motion.section
                className={styles.principlesSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <h2 className={styles.sectionTitle}>{l(guildData.principlesTitle)}</h2>
                <CovenantList items={guildData.principles} />
            </motion.section>

            <motion.section
                className={styles.applySection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <h2 className={styles.applyTitle}>{l(guildData.applyTitle)}</h2>
                <p className={styles.applyDescription}>{l(guildData.applyDescription)}</p>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <a href={buildApplicationMailto()} className={styles.applyButton}>
                        <Mail size={20} />
                        {l(guildData.applyButton)}
                    </a>

                    <span className={styles.email}>{GUILD_EMAIL}</span>

                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', marginTop: '1rem' }}>
                        {l(guildData.footer)}
                    </p>
                </div>
            </motion.section>
        </PageTransition>
    );
};

export default Community;
