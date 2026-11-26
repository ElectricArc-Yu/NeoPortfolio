import React from 'react';
import { ClipboardList, FileCode, FlaskConical, GraduationCap, type LucideIcon } from 'lucide-react';
import type { GDDType } from '@/content';

const ICONS: Record<GDDType, LucideIcon> = {
    Test: ClipboardList,
    Analysis: FlaskConical,
    Methodology: GraduationCap,
    GDD: FileCode,
};

const GddTypeIcon: React.FC<{ type: GDDType }> = ({ type }) => {
    const Icon = ICONS[type];
    return <Icon size={18} />;
};

export default GddTypeIcon;
