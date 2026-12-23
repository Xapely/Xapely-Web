import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { CONTACT_EMAIL, PAGE_HREF, type PageKey } from '../layout/navigation';
import { Container } from '../ui/Container';
import { termsVersion } from './LegalContent';

interface LegalDocumentProps {
    title: string;
    /** The other policy, linked under the title so readers can move between them. */
    related: { label: string; page: PageKey };
    children: ReactNode;
}

/** termsVersion is the effective date (YYYY-MM-DD); shown as "17 November 2026". */
const effectiveDate = new Date(`${termsVersion}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
});

const metaLink = 'rounded-control font-semibold text-brand-strong underline decoration-2 underline-offset-4 hover:decoration-4 active:opacity-80';

interface Heading {
    id: string;
    text: string;
}

function ContentsList({ headings }: { headings: readonly Heading[] }) {
    return (
        <ol className="mt-3 border-t border-line">
            {headings.map(heading => (
                <li key={heading.id} className="border-b border-line">
                    <a href={`#${heading.id}`} className="block rounded-control py-2.5 leading-[1.4] underline-offset-4 hover:text-ink hover:underline active:text-brand-strong">{heading.text}</a>
                </li>
            ))}
        </ol>
    );
}

/** Page body for /terms and /privacy: title, contents list, then the policy text at a comfortable reading width. */
export function LegalDocument({ title, related, children }: LegalDocumentProps) {
    const article = useRef<HTMLElement>(null);
    // The policy text is shared with the Orbit app, so the list is read from its headings.
    const [headings, setHeadings] = useState<readonly Heading[]>([]);

    useEffect(() => {
        const found = article.current?.querySelectorAll<HTMLElement>('h2[id]') ?? [];
        setHeadings(Array.from(found, h => ({ id: h.id, text: h.textContent ?? '' })));
    }, [title]);

    return (
        <>
            <div className="bg-tint">
                <Container className="grid gap-8 py-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20 lg:py-20">
                    <h1 className="text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98] font-semibold">{title}</h1>
                    <div className="space-y-2 text-lg leading-[1.6]">
                        <p>Effective {effectiveDate}.</p>
                        <p>Questions? Email <a href={`mailto:${CONTACT_EMAIL}`} className={metaLink}>{CONTACT_EMAIL}</a>.</p>
                        <p><Link to={PAGE_HREF[related.page]} className={metaLink}>{related.label}</Link></p>
                    </div>
                </Container>
            </div>

            <Container className="grid gap-10 py-12 lg:grid-cols-[18rem_1fr] lg:gap-24 lg:py-20">
                <nav aria-label="On this page" className="hidden lg:block">
                    <div className="sticky top-24 max-h-[calc(100svh-7rem)] overflow-y-auto pr-2">
                        <h2 className="text-xl font-semibold">On this page</h2>
                        <ContentsList headings={headings} />
                    </div>
                </nav>
                <details className="lg:hidden">
                    <summary className="cursor-pointer rounded-control py-2 font-display text-xl font-semibold text-ink">On this page</summary>
                    <ContentsList headings={headings} />
                </details>
                <article ref={article} className="legal-prose max-w-[68ch]">{children}</article>
            </Container>
        </>
    );
}
