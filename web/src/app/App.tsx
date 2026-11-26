import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import Layout from './layout/Layout';
import ScrollToTop from './ScrollToTop';
import NotFound from './NotFound';
import { enabledRoutes } from './routes';
import BootGate from '@/boot/BootGate';
import PageTitleProvider from '@/shared/ui/PageTitleProvider';

function App() {
    return (
        <LanguageProvider>
            <BootGate>
                <PageTitleProvider>
                <BrowserRouter>
                    <ScrollToTop />
                    <Routes>
                        <Route path="/" element={<Layout />}>
                            {enabledRoutes.map(({ key, path, component: Page }) =>
                                path === ''
                                    ? <Route key={key} index element={<Page />} />
                                    : <Route key={key} path={path} element={<Page />} />
                            )}
                            <Route path="*" element={<NotFound />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
                </PageTitleProvider>
            </BootGate>
        </LanguageProvider>
    );
}

export default App;
