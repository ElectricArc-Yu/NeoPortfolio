import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProjectCard from '@/features/projects/ui/ProjectCard';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { BrowserRouter } from 'react-router-dom';
import React from 'react';
import type { Project } from '@/content';

/** framer-motion stand-in: animation props are passed through and ignored. */
type MotionProps = React.PropsWithChildren<Record<string, unknown>>;

// Mock UI messages
vi.mock('@/i18n/languages', async () =>
    (await import('./helpers/i18nMock')).languagesModule({
    EN: {
        'Sales': 'Sales',
        'Work Hours': 'Work Hours'
    },
    CN: {}
}));

// Mock Framer Motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }: MotionProps) => <div {...props}>{children}</div>,
    },
    useScroll: () => ({ scrollYProgress: 0 }),
    useTransform: () => 0,
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
}));

const mockProject: Project = {
    id: 'test-project',
    titles: { EN: 'Test Title', CN: '测试标题' },
    shortDescriptions: { EN: 'Short Desc', CN: '简短描述' },
    descriptions: { EN: 'Desc' },
    type: 'Commercial',
    showPriority: 0,
    images: [],
    thumbnail: 'thumb.png',
    engine: 'Unity',
    status: { EN: 'Released', CN: '已发布' },
    sales: '1M+',
    role: ['Designer', 'Programmer'],
    techStack: ['C#', 'Unity'],
    links: [{ type: 'demo', urls: { EN: 'demo.com' }, labels: { EN: 'Demo' } }]
};

describe('ProjectCard Component', () => {
    it('renders project info correctly in English', () => {
        render(
            <BrowserRouter>
                <LanguageProvider>
                    <ProjectCard project={mockProject} />
                </LanguageProvider>
            </BrowserRouter>
        );

        expect(screen.getByText('Test Title')).toBeInTheDocument();
        expect(screen.getByText('Short Desc')).toBeInTheDocument();
        expect(screen.getByText('1M+')).toBeInTheDocument();
        // Sales take the corner; status shows only when there is no metric.
        expect(screen.queryByText('Released')).not.toBeInTheDocument();
    });

    it('shows the status in the corner when there is no sales figure', () => {
        const unreleased: Project = { ...mockProject, sales: undefined, status: { EN: 'Unreleased' } };
        render(
            <BrowserRouter>
                <LanguageProvider>
                    <ProjectCard project={unreleased} />
                </LanguageProvider>
            </BrowserRouter>
        );
        expect(screen.getByText('Unreleased')).toBeInTheDocument();
    });

    it('shows GDD badge if document links exist', () => {
        const projectWithGDD: Project = { ...mockProject, links: [{ type: 'doc', urls: { EN: 'gdd.com' }, labels: { EN: 'GDD' } }] };
        render(
            <BrowserRouter>
                <LanguageProvider>
                    <ProjectCard project={projectWithGDD} />
                </LanguageProvider>
            </BrowserRouter>
        );
        expect(screen.getByText('GDD')).toBeInTheDocument();
    });

    it('shows work hours for non-commercial projects', () => {
        const personalProject: Project = {
            ...mockProject,
            type: 'Personal',
            workHours: 100,
            sales: undefined
        };
        render(
            <BrowserRouter>
                <LanguageProvider>
                    <ProjectCard project={personalProject} />
                </LanguageProvider>
            </BrowserRouter>
        );
        expect(screen.getByText('100h')).toBeInTheDocument();
    });
});
