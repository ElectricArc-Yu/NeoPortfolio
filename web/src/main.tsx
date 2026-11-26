import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from '@/app/App';
import { installCopyGuard } from '@/boot/copyGuard';
import { redirectLegacyHashUrl } from '@/boot/legacyHashRedirect';

redirectLegacyHashUrl();
installCopyGuard();

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
