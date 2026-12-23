/**
 * Light and dark ("night") themes. The choice lives on <html data-theme>,
 * set before first paint by the inline script in index.html (kept in step
 * with THEME_KEY and the colours below), so the page never flashes the
 * wrong theme. Light unless the visitor has switched it.
 */
export type Theme = 'light' | 'dark';

export const THEME_KEY = 'xapely.theme';

/** Browser chrome colour per theme: the page colour in each. */
const CHROME: Record<Theme, string> = { light: '#ffffff', dark: '#0a1b3d' };

export function readTheme(): Theme {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

const listeners = new Set<() => void>();

export function subscribeTheme(onChange: () => void): () => void {
    listeners.add(onChange);
    return () => listeners.delete(onChange);
}

export function applyTheme(next: Theme): void {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CHROME[next]);
    try {
        localStorage.setItem(THEME_KEY, next);
    } catch {
        // Private mode: the choice lasts for this visit only.
    }
    listeners.forEach(listener => listener());
}
