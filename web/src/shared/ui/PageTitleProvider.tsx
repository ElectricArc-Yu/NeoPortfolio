import React, { useState, type ReactNode } from 'react';
import { PageTitleContext } from '@/shared/hooks/usePageTitle';

/** Holds a page-provided title override (e.g. a project name) for the layout to render. */
const PageTitleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [title, setTitle] = useState<string | undefined>(undefined);
    return <PageTitleContext.Provider value={{ title, setTitle }}>{children}</PageTitleContext.Provider>;
};

export default PageTitleProvider;
