import type { ComponentType } from 'react';
import type { LucideIcon } from 'lucide-react';
import { BookOpenText, Briefcase, FileStack, FileText, GraduationCap, LayoutGrid, Library, Mail, Play, Users } from 'lucide-react';

// Static imports on purpose: every page ships in the main bundle so the
// boot sequence can preload everything once, in a fixed order.
import Home from '@/features/projects/Home';
import ProjectDetail from '@/features/projects/ProjectDetail';
import Resume from '@/features/resume/Resume';
import Academic from '@/features/academic/Academic';
import WorkExamples from '@/features/work-examples/WorkExamples';
import Docs from '@/features/docs/Docs';
import DocPage from '@/features/docs/DocPage';
import Media from '@/features/media/Media';
import Documents from '@/features/documents/Documents';
import Services from '@/features/services/Services';
import Community from '@/features/community/Community';
import Contact from '@/features/contact/Contact';

export interface PageRoute {
    /** Used for `page.<key>.title` locale keys and favicon overrides. */
    key: string;
    /** Path relative to the layout route; '' = index. */
    path: string;
    component: ComponentType;
    /** Shown in the navbar when present. `labelKey` is a UI translation key. */
    nav?: { icon: LucideIcon; labelKey: string };
    /** false = route and nav entry are both removed. */
    enabled: boolean;
}

/** Single source of truth for pages: routing, navbar order and page titles. */
export const PAGE_ROUTES: PageRoute[] = [
    { key: 'home', path: '', component: Home, nav: { icon: LayoutGrid, labelKey: 'Portfolio' }, enabled: true },
    { key: 'workExamples', path: 'work-examples', component: WorkExamples, nav: { icon: FileStack, labelKey: 'Work Examples' }, enabled: true },
    { key: 'services', path: 'services', component: Services, nav: { icon: Briefcase, labelKey: 'Services' }, enabled: import.meta.env.DEV },
    { key: 'resume', path: 'resume', component: Resume, nav: { icon: FileText, labelKey: 'Resume' }, enabled: true },
    { key: 'academic', path: 'academic', component: Academic, nav: { icon: GraduationCap, labelKey: 'Academic' }, enabled: true },
    // Services, Community and Contact are not in the release build yet (development only).
    // The document list is a working page: only in development. Single documents stay public (Work Examples opens them).
    { key: 'docs', path: 'docs', component: Docs, nav: { icon: BookOpenText, labelKey: 'Docs' }, enabled: import.meta.env.DEV },
    { key: 'doc', path: 'docs/:id', component: DocPage, enabled: true },
    { key: 'documents', path: 'documents', component: Documents, nav: { icon: Library, labelKey: 'Paper Work' }, enabled: false },
    { key: 'media', path: 'media', component: Media, nav: { icon: Play, labelKey: 'Media' }, enabled: false },
    { key: 'community', path: 'community', component: Community, nav: { icon: Users, labelKey: 'Community' }, enabled: import.meta.env.DEV },
    { key: 'contact', path: 'contact', component: Contact, nav: { icon: Mail, labelKey: 'Contact Me' }, enabled: import.meta.env.DEV },
    { key: 'project', path: 'project/:id', component: ProjectDetail, enabled: true },
];

export const enabledRoutes = PAGE_ROUTES.filter(r => r.enabled);

/** Route key for a router pathname such as '/media' or '/project/foo'. */
export function getPageKey(pathname: string): string | undefined {
    const first = pathname.split('/').filter(Boolean)[0] ?? '';
    return enabledRoutes.find(r => r.path.split('/')[0] === first)?.key;
}
