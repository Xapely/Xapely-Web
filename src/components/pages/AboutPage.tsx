import { Link } from 'react-router';
import { featureGroup } from '../../content/orbit';
import { PAGE_HREF, PAGES } from '../layout/navigation';
import { SiteLayout } from '../layout/SiteLayout';
import { OrbitDashboard } from '../scenes/OrbitDashboard';
import { InvoicePaper } from '../scenes/Papers';
import { PayPhone } from '../scenes/Phone';
import { ButtonLink } from '../ui/Button';
import { CheckList } from '../ui/CheckList';
import { Container } from '../ui/Container';
import { OrbitRings } from '../ui/OrbitRings';

const FACTS = [
    { value: 'Lagos', label: 'Where we build Xapely' },
    { value: '3 ways', label: 'To get paid: card, USSD and bank transfer' },
    { value: '1 place', label: 'For invoices, payments and clients' },
] as const;

const GOALS: readonly { title: string; body: string }[] = [
    { title: 'Empower thousands of businesses', body: 'Give businesses of every size the tools to run, manage and scale with ease.' },
    { title: 'Make payments seamless', body: 'Let clients pay the way they prefer: card, USSD or bank transfer.' },
    { title: 'Save time and effort', body: 'Cut the admin around invoicing so you can focus less on the hassle and more on growth.' },
    { title: 'Build a trusted platform', body: 'Keep every invoice compliant and every payment accounted for.' },
    { title: 'Keep it simple', body: 'Practical tools designed around how your business already works.' },
    { title: 'Bring it all together', body: 'Step by step, put everything your business needs in one place.' },
];

const AREAS = ['invoicing', 'payments', 'clients', 'team'].map(featureGroup);
const CLOSING_POINTS = ['VAT on every invoice', 'Card, USSD and bank transfer', 'Sent on WhatsApp or email', 'Built in Lagos'] as const;

const sectionHeading = 'text-[clamp(2.25rem,4.4vw,4rem)] leading-none font-semibold';
const halfHeading = 'text-[clamp(2rem,3.4vw,3rem)] leading-[1.02] font-semibold';
const textLink = 'rounded-control font-semibold text-brand-strong underline decoration-2 underline-offset-4 hover:decoration-4 active:text-ink';

export function AboutPage() {
    return (
        <SiteLayout meta={PAGES.about}>
            <section className="overflow-hidden bg-tint">
                <Container className="grid gap-12 pt-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pt-20">
                    <div className="lg:pb-20">
                        <h1 className="text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98] font-semibold">Running a business should be simple.</h1>
                        <p className="mt-7 max-w-[34rem] text-lg leading-[1.6]">
                            Xapely builds tools that help you save time, stay organised and grow. Orbit, our invoicing platform, is where we’re starting.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <ButtonLink to={PAGE_HREF.home}>Meet Orbit</ButtonLink>
                            <Link to={PAGE_HREF.contact} className={textLink}>Talk to us</Link>
                        </div>
                    </div>
                    <div className="relative isolate h-88 lg:h-auto lg:min-h-116">
                        <OrbitRings className="absolute top-1/2 left-1/2 -z-10 w-[60rem] max-w-none -translate-x-1/2 -translate-y-1/2" ringClassName="stroke-brand/30" />
                        <OrbitDashboard className="absolute top-0 left-0 w-[34rem] max-w-none sm:w-[52rem]" />
                    </div>
                </Container>
            </section>

            <Container>
                <dl className="grid border-b border-line sm:grid-cols-3 sm:gap-10">
                    {FACTS.map(fact => (
                        <div key={fact.value} className="flex flex-col gap-2 border-line py-6 not-first:border-t sm:py-12 sm:not-first:border-t-0">
                            <dt className="order-last">{fact.label}</dt>
                            <dd className="font-display text-[2.5rem] leading-none font-semibold tracking-[-0.03em] text-ink lg:text-[3.25rem]">{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </Container>

            <section className="bg-page py-16 lg:py-28">
                <Container className="grid gap-8 lg:grid-cols-2 lg:gap-32">
                    <h2 className={sectionHeading}>Simple, practical, and built for the way your business works.</h2>
                    <div className="max-w-[34rem] space-y-5 text-lg leading-[1.6] lg:pt-1">
                        <p>No complex systems, no wasted time, just tools that work for you.</p>
                        <p>We’ve started, but this is just the beginning. Step by step, we’re building a platform that brings together everything your business needs, all in one place.</p>
                        <p>Orbit works with the channels your clients already use: <strong className="font-semibold text-ink">WhatsApp, email, card, USSD and bank transfer.</strong></p>
                    </div>
                </Container>
            </section>

            <Container className="grid gap-6 lg:grid-cols-2">
                <section className="flex flex-col items-start overflow-hidden rounded-panel bg-tint px-7 pt-9 sm:px-10 lg:px-12 lg:pt-14">
                    <h2 className={halfHeading}>Our mission is to make running your business simple.</h2>
                    <p className="mt-5 max-w-[34rem] text-lg leading-[1.6]">
                        By creating tools that save you time, reduce stress and help you get paid faster, we want you to focus less on the hassle and more on growth.
                    </p>
                    <ButtonLink to={PAGE_HREF.waitlist} className="mt-8">Join the waitlist</ButtonLink>
                    <div className="mt-auto flex h-88 w-full items-start pt-12"><InvoicePaper /></div>
                </section>
                <section className="relative isolate flex flex-col items-start overflow-hidden rounded-panel bg-ledger px-7 pt-9 text-paper sm:px-10 lg:px-12 lg:pt-14 dark:bg-surface">
                    <OrbitRings className="absolute -right-60 -bottom-72 -z-10 w-[52rem] max-w-none" ringClassName="stroke-brand/40" />
                    <h2 className={`${halfHeading} text-paper`}>Our vision</h2>
                    <p className="mt-5 max-w-[34rem] text-lg leading-[1.6]">
                        We see a future where every business can find everything it needs to succeed in one place. We want Xapely to be the platform you rely on to run, manage and scale your business with ease.
                    </p>
                    <ButtonLink to={PAGE_HREF.home} className="mt-8">See what Orbit does</ButtonLink>
                    <div className="mt-auto flex h-88 w-full items-start pt-12"><PayPhone /></div>
                </section>
            </Container>

            <section className="bg-page py-16 lg:py-28">
                <Container>
                    <h2 className={sectionHeading}>What we’re working towards</h2>
                    <dl className="mt-10 lg:mt-14">
                        {GOALS.map(goal => (
                            <div key={goal.title} className="grid gap-1 border-t border-line py-5 lg:grid-cols-2 lg:gap-32">
                                <dt className="font-display text-xl leading-[1.3] font-semibold tracking-[-0.02em] text-ink">{goal.title}</dt>
                                <dd className="max-w-[34rem] leading-[1.6]">{goal.body}</dd>
                            </div>
                        ))}
                    </dl>
                    <h2 className="mt-16 text-2xl font-semibold lg:mt-24">What Orbit covers</h2>
                    <dl className="mt-6">
                        {AREAS.map(area => (
                            <div key={area.id} className="grid gap-1 border-t border-line py-5 lg:grid-cols-2 lg:gap-32">
                                <dt className="font-display text-xl leading-[1.3] font-semibold tracking-[-0.02em] text-ink">{area.title}</dt>
                                <dd className="max-w-[34rem] leading-[1.6]">{area.summary}</dd>
                            </div>
                        ))}
                    </dl>
                    <Link to={`${PAGE_HREF.pricing}#compare`} className={`mt-6 inline-block ${textLink}`}>See what’s included</Link>
                </Container>
            </section>

            <Container className="pb-16 lg:pb-28">
                <section className="night relative isolate grid gap-10 overflow-hidden rounded-panel px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:p-16">
                    <OrbitRings className="absolute -right-72 -bottom-80 -z-10 w-[46rem] max-w-none" ringClassName="stroke-brand/40" />
                    <h2 className={sectionHeading}>Run your business with less admin.</h2>
                    <div>
                        <CheckList items={CLOSING_POINTS} className="text-ink" />
                        <p className="mt-6 max-w-[30rem] text-lg leading-[1.6]">Orbit opens to the public soon. Join the waitlist and we’ll email you the moment it’s ready.</p>
                        <ButtonLink to={PAGE_HREF.waitlist} className="mt-6">Join the waitlist</ButtonLink>
                    </div>
                </section>
            </Container>
        </SiteLayout>
    );
}
