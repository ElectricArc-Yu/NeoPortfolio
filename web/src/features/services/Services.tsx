import React from 'react';
import { motion } from 'framer-motion';
import { servicesData } from '@/content';
import { useLocalized, usePageText } from '@/i18n/useLocalized';
import { fadeInUp } from '@/shared/lib/variants';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import { formatCtaText, formatMarkdown, formatServiceStatus, sortServices } from './model/services';
import ServiceCard from './ui/ServiceCard';
import styles from './Services.module.css';

const Services: React.FC = () => {
    const { l, t, language } = useLocalized();
    const { title, subtitle } = usePageText('services');

    return (
        <PageTransition className={styles.container}>
            <PageHeader title={title} subtitle={subtitle} latin="Services" hue={3} />

            {servicesData.serviceStatus && (
                <motion.div
                    className={styles.statusBanner}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <span className={styles.statusIcon}>⚠️</span>
                    {formatServiceStatus(servicesData.serviceStatus, language, t)}
                </motion.div>
            )}

            {/* Intro Section */}
            <motion.section
                className={styles.introSection}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
            >
                <div className={styles.introText}>
                    <p
                        className={styles.introParagraph}
                        dangerouslySetInnerHTML={{ __html: l(servicesData.intro) ?? '' }}
                    />
                </div>
            </motion.section>

            {/* About Me Section */}
            <motion.section
                className={styles.aboutSection}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className={styles.sectionTitle}>{l(servicesData.aboutTitle)}</h2>
                <div
                    className={styles.aboutContent}
                    dangerouslySetInnerHTML={{ __html: formatMarkdown(l(servicesData.aboutContent) ?? '') }}
                />
            </motion.section>

            {/* Services Grid Section */}
            <section className={styles.servicesSection}>
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {l(servicesData.sectionTitle)}
                </motion.h2>

                <div className={styles.serviceGrid}>
                    {sortServices(servicesData.items).map(service => (
                        <ServiceCard key={service.id} service={service} contact={servicesData.contact} />
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <motion.section
                className={styles.ctaSection}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <p
                    className={styles.ctaText}
                    dangerouslySetInnerHTML={{ __html: formatCtaText(l(servicesData.ctaText) ?? '') }}
                />
            </motion.section>
        </PageTransition>
    );
};

export default Services;
