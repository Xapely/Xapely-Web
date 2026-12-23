import { Link } from 'react-router';
import logoUrl from '../../../assets/images/logo.webp';
import { Container } from '../ui/Container';
import { hasSocialLinks, SocialLinks } from '../ui/SocialLinks';
import { CONTACT_EMAIL, PAGE_HREF } from './navigation';

/** `to` is a route on this site; `href` leaves it (e.g. mailto:). */
type FooterLink = { label: string } & ({ to: string; href?: never } | { href: string; to?: never });

interface FooterColumn {
    title: string;
    links: readonly FooterLink[];
}

const COLUMNS: readonly FooterColumn[] = [
    {
        title: 'Orbit',
        links: [
            { label: 'Features', to: `${PAGE_HREF.home}#features` },
            { label: 'How it works', to: `${PAGE_HREF.home}#how-it-works` },
            { label: 'Pricing', to: PAGE_HREF.pricing },
            { label: 'Join the waitlist', to: PAGE_HREF.waitlist },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About us', to: PAGE_HREF.about },
            { label: 'Contact', to: PAGE_HREF.contact },
            { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
        ],
    },
    {
        title: 'Legal',
        links: [
            { label: 'Terms of Service', to: PAGE_HREF.terms },
            { label: 'Privacy Policy', to: PAGE_HREF.privacy },
        ],
    },
];

const footerLink = 'inline-block rounded-control py-1.5 underline-offset-4 hover:text-ink hover:underline active:text-brand-strong';

export function Footer() {
    return (
        <footer className="border-t border-line bg-page">
            <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_1.4fr] lg:py-20">
                <div className="flex flex-col items-start gap-5">
                    <img src={logoUrl} alt="Xapely" width={106} height={30} loading="lazy" className="h-9 w-auto" />
                    <p className="max-w-xs text-lg leading-[1.5]">Simple tools to run, manage and grow your business.</p>
                    {hasSocialLinks && (
                        <div>
                            <h2 className="font-body text-base font-semibold tracking-normal">Follow us</h2>
                            <SocialLinks className="mt-2 -ml-3" />
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
                    {COLUMNS.map(column => (
                        <div key={column.title}>
                            <h2 className="font-body text-base font-semibold tracking-normal">{column.title}</h2>
                            <ul className="mt-2">
                                {column.links.map(link => (
                                    <li key={link.label}>
                                        {link.to !== undefined
                                            ? <Link to={link.to} className={footerLink}>{link.label}</Link>
                                            : <a href={link.href} className={footerLink}>{link.label}</a>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <p className="text-sm lg:col-span-2">© 2026 Xapely. All rights reserved.</p>
            </Container>
        </footer>
    );
}
