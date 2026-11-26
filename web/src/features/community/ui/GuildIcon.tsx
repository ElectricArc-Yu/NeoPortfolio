import React from 'react';
import {
    Activity, Anchor, ArrowRightLeft, Award, CheckCircle2, Contact, Eye, FileCode, Globe,
    HeartHandshake, HelpCircle, Headphones, Lock, LogOut, MessageCircle, Shield, Target,
    UserMinus, Users, XCircle, Zap, type LucideIcon,
} from 'lucide-react';

/** Icon names used by `guildData` (`iconName`). Unknown names fall back to Target. */
const ICONS: Record<string, LucideIcon> = {
    Target, Shield, Zap, Users, Contact, XCircle, Lock, MessageCircle, HeartHandshake, FileCode,
    Activity, UserMinus, Headphones, Award, ArrowRightLeft, Eye, HelpCircle, CheckCircle2, LogOut,
    Globe, Anchor,
};

interface GuildIconProps {
    name: string;
    size?: number;
}

const GuildIcon: React.FC<GuildIconProps> = ({ name, size = 24 }) => {
    const Icon = ICONS[name] ?? Target;
    return <Icon size={size} />;
};

export default GuildIcon;
