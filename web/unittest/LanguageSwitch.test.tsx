import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LanguageSwitch from '@/app/layout/LanguageSwitch';
import { LanguageProvider } from '@/i18n/LanguageProvider';

// Mock UI messages
vi.mock('@/i18n/languages', async () =>
    (await import('./helpers/i18nMock')).languagesModule({
    EN: {},
    CN: {},
    JA: {}
}));

// Mock lucide-react icons
vi.mock('lucide-react', () => ({
    Globe: () => <div data-testid="globe-icon" />,
    Check: () => <div data-testid="check-icon" />
}));

describe('LanguageSwitch Component', () => {
    it('renders the current language label', () => {
        render(
            <LanguageProvider>
                <LanguageSwitch />
            </LanguageProvider>
        );

        expect(screen.getByTestId('globe-icon')).toBeInTheDocument();
    });

    it('opens the language drawer and lists every language', () => {
        render(
            <LanguageProvider>
                <LanguageSwitch />
            </LanguageProvider>
        );

        const trigger = screen.getByRole('button', { expanded: false });
        fireEvent.click(trigger);

        expect(trigger).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getAllByRole('option')).toHaveLength(3);
    });
});
