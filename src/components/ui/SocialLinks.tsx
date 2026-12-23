import xIcon from '../../../assets/icons/x.svg';
import instagramIcon from '../../../assets/icons/instagram.svg';
import facebookIcon from '../../../assets/icons/facebook.svg';
import linkedinIcon from '../../../assets/icons/linkedin.svg';
import { cn } from '../../lib/cn';

interface Social {
    label: string;
    icon: string;
    /** The profile's address. Null until the profile exists: a link to nowhere is never shown. */
    href: string | null;
}

// Add each address when the profile exists and its icon appears in the footer and on the waitlist page.
const SOCIALS: readonly Social[] = [
    { label: 'Xapely on X', icon: xIcon, href: null },
    { label: 'Xapely on Instagram', icon: instagramIcon, href: null },
    { label: 'Xapely on Facebook', icon: facebookIcon, href: null },
    { label: 'Xapely on LinkedIn', icon: linkedinIcon, href: null },
];

const LIVE = SOCIALS.filter((social): social is Social & { href: string } => social.href !== null);

export const hasSocialLinks = LIVE.length > 0;

/** Sits on the blue side. Renders nothing until a profile exists. */
export function SocialLinks({ className }: { className?: string }) {
    if (!hasSocialLinks) return null;
    return (
        <ul className={cn('flex gap-1', className)}>
            {LIVE.map(social => (
                <li key={social.label}>
                    <a href={social.href} aria-label={social.label} className="grid size-11 place-items-center rounded-control transition-transform hover:bg-paper/25 active:scale-95">
                        <img src={social.icon} alt="" width={20} height={20} loading="lazy" className="size-5 brightness-0" />
                    </a>
                </li>
            ))}
        </ul>
    );
}
