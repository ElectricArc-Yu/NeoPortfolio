import { createContext, useContext, useEffect } from 'react';

export interface PageTitleState {
    title: string | undefined;
    setTitle: (title: string | undefined) => void;
}

export const PageTitleContext = createContext<PageTitleState>({ title: undefined, setTitle: () => {} });

/** Pages call this to replace the route's default page title. Cleared on unmount. */
export function usePageTitle(title: string | undefined) {
    const { setTitle } = useContext(PageTitleContext);
    useEffect(() => {
        setTitle(title);
        return () => setTitle(undefined);
    }, [title, setTitle]);
}

/** Layout-side read of the current override. */
export const usePageTitleOverride = () => useContext(PageTitleContext).title;
