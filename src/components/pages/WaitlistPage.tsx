import { PAGES } from '../layout/navigation';
import { SiteLayout } from '../layout/SiteLayout';
import { LiveInvoice } from '../sections/home/LiveInvoice';
import { Container } from '../ui/Container';
import { OrbitRings } from '../ui/OrbitRings';
import { SocialLinks } from '../ui/SocialLinks';
import { WaitlistForm } from '../waitlist/WaitlistForm';

const INCLUDED = ['Invoices with VAT', 'WhatsApp and email', 'Card, USSD and bank transfer', 'Automatic receipts'] as const;

export function WaitlistPage() {
    return (
        <SiteLayout meta={PAGES.waitlist}>
            <section className="overflow-hidden bg-tint">
                <Container className="grid gap-12 py-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-16">
                    <div className="max-w-[34rem]">
                        <h1 className="text-[clamp(3.25rem,6.6vw,6rem)] leading-[0.92] font-semibold">
                            <span className="block">Invoice.</span>
                            <span className="block">Share.</span>
                            <span className="block">Get paid.</span>
                        </h1>
                        <p className="mt-8 text-lg leading-[1.6]">
                            Chasing payments and keeping invoices in order takes time you could spend on your business. <strong className="font-semibold text-ink">Orbit</strong> puts it in one place: create compliant invoices, share them on WhatsApp or email, and get paid by card, USSD or bank transfer.
                        </p>
                        <div className="mt-8">
                            <WaitlistForm source="waitlist_page" note="We’ll only use your details to tell you when Orbit opens." />
                        </div>
                    </div>
                    <div className="relative isolate">
                        <OrbitRings className="absolute top-72 left-1/2 -z-10 w-[50rem] max-w-none -translate-x-1/2 -translate-y-1/2" ringClassName="stroke-brand/30" />
                        <LiveInvoice />
                        <ul className="mt-10 border-t border-brand/30 text-lg lg:mt-12">
                            {INCLUDED.map(item => <li key={item} className="border-b border-brand/30 py-3">{item}</li>)}
                        </ul>
                        <SocialLinks className="mt-8 -ml-3" />
                    </div>
                </Container>
            </section>
        </SiteLayout>
    );
}
