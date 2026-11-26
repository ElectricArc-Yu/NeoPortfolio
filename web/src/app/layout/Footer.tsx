import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { site } from '@/config/site';
import styles from './Layout.module.css';

const Footer: React.FC = () => {
    const { t } = useLanguage();
    const subFooter = t('footer.subFooter');

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <p className={styles.copyright}>
                    © {site.footer.year} {site.footer.owner}. {t('footer.disclaimer')}
                </p>
                {subFooter && subFooter !== 'footer.subFooter' && (
                    <p className={styles.disclaimer}>{subFooter}</p>
                )}
            </div>
        </footer>
    );
};

export default Footer;
