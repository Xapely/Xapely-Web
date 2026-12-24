import { useEffect, useId, useState } from 'react';
import { Link, NavLink, useMatch } from 'react-router';
import logoUrl from '../../../assets/images/logo.webp';
import { cn } from '../../lib/cn';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useWaitlist } from '../waitlist/WaitlistProvider';
import { NAV_ITEMS, PAGE_HREF } from './navigation';

const navLink = 'rounded-control py-1 text-base font-medium text-body hover:text-ink active:text-brand-strong aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-brand aria-[current=page]:decoration-3 aria-[current=page]:underline-offset-8';

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuId = useId();
    const onWaitlistPage = useMatch(PAGE_HREF.waitlist) !== null;
    const onHomePage = useMatch(PAGE_HREF.home) !== null;
    const { status } = useWaitlist();
    // One prompt on screen at a time: the homepage has the form itself, so the button shows only while that is out of sight.
    const [formOffScreen, setFormOffScreen] = useState(false);
    const showJoin = status !== 'joined' && (onHomePage ? formOffScreen : !onWaitlistPage);

    useEffect(() => {
        const form = onHomePage ? document.getElementById('join') : null;
        if (!form) return;
        const observer = new IntersectionObserver(entries => {
            const latest = entries[entries.length - 1];
            if (latest) setFormOffScreen(!latest.isIntersecting);
        }, { rootMargin: '-64px 0px 0px' });
        observer.observe(form);
        return () => observer.disconnect();
    }, [onHomePage]);

    // Links don't reload the page any more, so the mobile menu has to close itself.
    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [menuOpen]);

    // NavLink sets aria-current="page" on the active link, which navLink styles.
    // `end` stops "/" from matching every route.
    const links = NAV_ITEMS.map(item => ({ ...item, to: PAGE_HREF[item.page] }));

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-page">
            <Container className="flex h-16 items-center justify-between gap-4">
                <Link to={PAGE_HREF.home} className="rounded-control" aria-label="Xapely home">
                    <img src={logoUrl} alt="" width={106} height={30} className="h-7 w-auto" />
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-8 md:flex lg:gap-10">
                    {links.map(link => (
                        <NavLink key={link.page} to={link.to} end className={navLink}>
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    {/* Kept in the layout while hidden, so the header doesn't shift when it appears. */}
                    <ButtonLink to={PAGE_HREF.waitlist} size="sm" className={cn(!showJoin && 'invisible')}>Join the waitlist</ButtonLink>
                    <ThemeToggle className="hidden md:grid" />
                    <button
                        type="button"
                        onClick={() => setMenuOpen(open => !open)}
                        aria-expanded={menuOpen}
                        aria-controls={menuId}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        className="-mr-2 grid size-11 place-items-center rounded-control text-ink transition-transform hover:bg-mist active:scale-95 md:hidden"
                    >
                        <Icon name={menuOpen ? 'close' : 'menu'} />
                    </button>
                </div>
            </Container>

            <nav id={menuId} aria-label="Mobile" className={cn('border-t border-line bg-page md:hidden', menuOpen ? 'block' : 'hidden')}>
                <Container className="flex flex-col py-3">
                    {links.map(link => (
                        <NavLink key={link.page} to={link.to} end onClick={closeMenu} className={cn(navLink, 'py-3 text-lg')}>
                            {link.label}
                        </NavLink>
                    ))}
                    <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
                        <span className="text-base font-medium">Light or dark</span>
                        <ThemeToggle />
                    </div>
                </Container>
            </nav>
        </header>
    );
}
