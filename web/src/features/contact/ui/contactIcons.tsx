import React from 'react';
import { Briefcase, Compass, Handshake, MonitorSmartphone, Users, type LucideIcon } from 'lucide-react';
import type { ContactSection } from '@/content';

type ContactIconName = ContactSection['iconName'];

/** Maps the `iconName` strings stored in contact data to icons. */
const CONTACT_ICONS: Record<ContactIconName, LucideIcon> = {
    Briefcase,
    Users,
    Handshake,
    MonitorSmartphone,
    Compass,
};

interface ContactIconProps {
    name: ContactIconName;
    size?: number;
}

/** Unknown names fall back to Briefcase. */
const ContactIcon: React.FC<ContactIconProps> = ({ name, size = 28 }) => {
    const Icon = CONTACT_ICONS[name] ?? Briefcase;
    return <Icon size={size} />;
};

export default ContactIcon;
