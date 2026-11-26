import React from 'react';
import { Mail } from 'lucide-react';
import type { ServiceItem, ServicesData } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import { buildMailto } from '../model/services';
import styles from '../Services.module.css';

interface ServiceCardProps {
    service: ServiceItem;
    contact?: ServicesData['contact'];
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, contact }) => {
    const { l, t } = useLocalized();
    const title = l(service.titles);

    let mailto: string | null = null;
    if (contact) {
        const template = service.emailTemplate;
        const subject = template?.subject ? l(template.subject) : `${l(contact.subjectPrefix) || ''} ${title}`;
        const body = template?.body ? l(template.body) : '';
        mailto = buildMailto(contact.email, subject || '', body || '');
    }

    return (
        <div className={styles.serviceCard}>
            <div className={styles.serviceContent}>
                {service.icon && <span className={styles.serviceIcon}>{service.icon}</span>}
                <h3 className={styles.serviceTitle}>{title}</h3>
                <p className={styles.serviceDesc}>{l(service.descriptions)}</p>
            </div>
            {mailto && (
                <a href={mailto} className={styles.inquiryButton}>
                    <Mail size={16} />
                    {l(service.ctaTitle) || t('Contact for Services')}
                </a>
            )}
        </div>
    );
};

export default ServiceCard;
