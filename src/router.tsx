import type { ComponentType } from 'react';
import { createBrowserRouter, Navigate, useLocation, type RouteObject } from 'react-router';
import { PAGES, type PageKey } from './components/layout/navigation';
import { RootLayout } from './components/layout/RootLayout';
import { HomePage } from './components/pages/HomePage';

/**
 * Route-level code splitting: only the home page (the landing page, where
 * first paint matters most) ships in the entry bundle. Every other page is
 * its own chunk, fetched when its route is first visited, so a visitor to
 * "/" doesn't download the legal pages, pricing, contact form, etc.
 */
type LazyPage = NonNullable<RouteObject['lazy']>;
const lazyPage = (load: () => Promise<ComponentType>): LazyPage =>
    async () => ({ Component: await load() });

const PAGE_LOADERS: Record<Exclude<PageKey, 'home'>, LazyPage> = {
    about: lazyPage(() => import('./components/pages/AboutPage').then(m => m.AboutPage)),
    pricing: lazyPage(() => import('./components/pages/PricingPage').then(m => m.PricingPage)),
    contact: lazyPage(() => import('./components/pages/ContactPage').then(m => m.ContactPage)),
    waitlist: lazyPage(() => import('./components/pages/WaitlistPage').then(m => m.WaitlistPage)),
    terms: lazyPage(() => import('./components/pages/LegalPages').then(m => m.TermsPage)),
    privacy: lazyPage(() => import('./components/pages/LegalPages').then(m => m.PrivacyPage)),
};

/** Keeps links from the old multi-page site (/about.html) working, including any #section. */
function LegacyRedirect({ to }: { to: string }) {
    const { search, hash } = useLocation();
    return <Navigate to={{ pathname: to, search, hash }} replace />;
}

const pageRoutes: RouteObject[] = (Object.keys(PAGES) as PageKey[]).flatMap(key => {
    const { path } = PAGES[key];
    const legacyPath = path === '/' ? '/index.html' : `${path}.html`;
    return [
        key === 'home' ? { path, Component: HomePage } : { path, lazy: PAGE_LOADERS[key] },
        { path: legacyPath, element: <LegacyRedirect to={path} /> },
    ];
});

export const router = createBrowserRouter([
    {
        Component: RootLayout,
        children: [
            ...pageRoutes,
            { path: '*', lazy: lazyPage(() => import('./components/pages/NotFoundPage').then(m => m.NotFoundPage)) },
        ],
    },
]);
