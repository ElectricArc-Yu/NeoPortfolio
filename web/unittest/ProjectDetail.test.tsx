import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProjectDetail from '@/features/projects/ProjectDetail';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import React from 'react';

/** framer-motion stand-in: animation props are passed through and ignored. */
type MotionProps = React.PropsWithChildren<Record<string, unknown>>;

// Mock UI messages
vi.mock('@/i18n/languages', async () =>
    (await import('./helpers/i18nMock')).languagesModule({
    EN: {
        'Project Role': 'Project Role',
        'Tech Stack': 'Tech Stack'
    },
    CN: {}
}));

// Mock Framer Motion
vi.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }: MotionProps) => <div {...props}>{children}</div>,
        header: ({ children, ...props }: MotionProps) => <header {...props}>{children}</header>,
        aside: ({ children, ...props }: MotionProps) => <aside {...props}>{children}</aside>,
        h1: ({ children, ...props }: MotionProps) => <h1 {...props}>{children}</h1>,
    },
    useScroll: () => ({ scrollYProgress: 0 }),
    useTransform: () => 0,
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
}));

// Mock Data
vi.mock('@/content', () => ({
    projects: [
        {
            id: 'test-project',
            titles: { EN: 'Test Project' },
            descriptions: { EN: 'Description' },
            type: 'Commercial',
            gameType: 'RPG',
            role: ['Designer'],
            techStack: ['Unity'],
            links: [
                { type: 'doc', labels: { EN: 'GDD' }, urls: { EN: 'gdd.pdf' } },
                { type: 'demo', labels: { EN: 'Demo' }, urls: { EN: 'demo.com' } }
            ],
            images: ['img1.png'],
            workDistribution: []
        }
    ]
}));

describe('ProjectDetail Page', () => {
    it('renders project details correctly', () => {
        render(
            <MemoryRouter initialEntries={['/project/test-project']}>
                <LanguageProvider>
                    <Routes>
                        <Route path="/project/:id" element={<ProjectDetail />} />
                    </Routes>
                </LanguageProvider>
            </MemoryRouter>
        );

        expect(screen.getByText('Test Project')).toBeInTheDocument();
        expect(screen.getByText('RPG')).toBeInTheDocument();
        expect(screen.getByText('Designer')).toBeInTheDocument();
    });

    it('redirects to home if project not found', () => {
        render(
            <MemoryRouter initialEntries={['/project/unknown']}>
                <LanguageProvider>
                    <Routes>
                        <Route path="/project/:id" element={<ProjectDetail />} />
                        <Route path="/" element={<div>Home Page</div>} />
                    </Routes>
                </LanguageProvider>
            </MemoryRouter>
        );

        expect(screen.getByText('Home Page')).toBeInTheDocument();
    });

    it('opens PDF modal when clicking doc link', () => {
        render(
            <MemoryRouter initialEntries={['/project/test-project']}>
                <LanguageProvider>
                    <Routes>
                        <Route path="/project/:id" element={<ProjectDetail />} />
                    </Routes>
                </LanguageProvider>
            </MemoryRouter>
        );

        const gddLink = screen.getByText('GDD');
        fireEvent.click(gddLink);

        // PdfModal should render - check if modal appears
        // The modal title or content should be visible after click
    });
});
