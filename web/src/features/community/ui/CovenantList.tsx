import React from 'react';
import type { GuildCovenantItem } from '@/content';
import { useLocalized } from '@/i18n/useLocalized';
import GuildIcon from './GuildIcon';
import styles from '../Community.module.css';

interface CovenantListProps {
    items: GuildCovenantItem[];
}

/** Icon + title + text entries (covenant items, principles). */
const CovenantList: React.FC<CovenantListProps> = ({ items }) => {
    const { l } = useLocalized();

    return (
        <div className={styles.covenantContent}>
            {items.map((item, index) => (
                <div key={index}>
                    <h3>
                        <span className={styles.iconWrapper}>
                            <GuildIcon name={item.iconName} size={18} />
                        </span>
                        {l(item.title)}
                    </h3>
                    <p>{l(item.text)}</p>
                </div>
            ))}
        </div>
    );
};

export default CovenantList;
