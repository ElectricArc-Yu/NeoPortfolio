import React from 'react';
import { Send } from 'lucide-react';
import { site } from '@/config/site';
import { contactData } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import PageTransition from '@/shared/ui/PageTransition';
import PageHeader from '@/shared/ui/PageHeader';
import { buildContactMailto } from './model/mailto';
import ContactIcon from './ui/contactIcons';
import styles from './Contact.module.css';

const Contact: React.FC = () => {
    const { l, t } = useLocalized();

    return (
        <PageTransition className={styles.container}>
            <PageHeader title={t('Contact Me')} subtitle={t('Contact Subtitle')} latin="Contact" hue={5} />

            <div className={styles.sectionsGrid}>
                {contactData.map((section) => (
                    <div key={section.id} className={styles.sectionCard}>
                        <div className={styles.iconWrapper}>
                            <ContactIcon name={section.iconName} />
                        </div>
                        <h2 className={styles.cardTitle}>{l(section.titles)}</h2>
                        <p className={styles.cardDesc}>{l(section.descriptions)}</p>
                        <a
                            href={buildContactMailto(site.contact.email, l(section.subjects) || '', l(section.bodies) || '')}
                            className={styles.contactButton}
                        >
                            <Send size={16} />
                            {t('Contact Immediately')}
                        </a>
                    </div>
                ))}
            </div>
        </PageTransition>
    );
};

export default Contact;
