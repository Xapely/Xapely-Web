import { useState, useSyncExternalStore, type MouseEvent } from 'react';
import { cva } from 'class-variance-authority';
import { applyTheme, readTheme, subscribeTheme, type Theme } from '../../lib/theme';
import { cn } from '../../lib/cn';

const toggle = cva(
    'relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full ring-1 transition-transform duration-200 ease-spring active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2',
    {
        variants: {
            tone: {
                light: 'text-ink ring-line hover:bg-surface hover:ring-brand/50 focus-visible:outline-brand',
                dark: 'text-paper ring-ledger-line hover:bg-ledger-raised hover:ring-brand/60 focus-visible:outline-paper',
            },
        },
    },
);

const icon = 'absolute size-5';

type StartViewTransition = (update: () => void) => { finished?: Promise<void> } | undefined;

/**
 * Day and night. By day a sun; by night a ringed planet, Orbit's own mark.
 * The switch is a view transition: the new sky opens out from the button as
 * a widening circle (styles/app.css). Without the API, or with reduced
 * motion, it switches at once.
 */
export function ThemeToggle({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
    const theme = useSyncExternalStore(subscribeTheme, readTheme, (): Theme => 'light');
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    // The icons only turn in answer to a click, never on page load.
    const [animated, setAnimated] = useState(false);

    function onClick(event: MouseEvent<HTMLButtonElement>) {
        setAnimated(true);
        const start = (document as Document & { startViewTransition?: StartViewTransition }).startViewTransition;
        if (!start || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            applyTheme(next);
            return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const root = document.documentElement.style;
        root.setProperty('--theme-x', `${x}px`);
        root.setProperty('--theme-y', `${y}px`);
        root.setProperty('--theme-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
        // Picks the motion in app.css: dark pulls the light in, light pushes out.
        const html = document.documentElement;
        html.setAttribute('data-theme-switch', next);
        const transition = start.call(document, () => applyTheme(next));
        const done = () => html.removeAttribute('data-theme-switch');
        if (transition?.finished) transition.finished.then(done, done);
        else done();
    }

    const motion = animated ? 'transition-[opacity,transform] duration-500 ease-spring' : '';
    const label = next === 'dark' ? 'Switch to dark mode' : 'Switch to light mode';

    return (
        <button type="button" onClick={onClick} aria-label={label} title={label} className={cn(toggle({ tone }), className)}>
            {/* Day: a sun. */}
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
                className={cn(icon, motion, theme === 'dark' ? 'rotate-90 scale-50 opacity-0' : 'opacity-100')}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
            </svg>
            {/* Night: a planet with its orbit ring. */}
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" strokeLinecap="round"
                className={cn(icon, motion, theme === 'dark' ? 'opacity-100' : '-rotate-90 scale-50 opacity-0')}>
                {/* The ring runs behind the planet, then its near half crosses in front. */}
                <ellipse cx="12" cy="12" rx="10" ry="3.6" transform="rotate(-24 12 12)" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="5" className="fill-brand" />
                <path d="M2 12a10 3.6 0 0 0 20 0" transform="rotate(-24 12 12)" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        </button>
    );
}
