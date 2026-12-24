import { Link } from 'react-router';
import { PAGE_HREF, PAGES } from '../layout/navigation';
import { SiteLayout } from '../layout/SiteLayout';
import { OrbitDashboard } from '../scenes/OrbitDashboard';
import { InvoicePaper } from '../scenes/Papers';
import { PayPhone } from '../scenes/Phone';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { OrbitRings } from '../ui/OrbitRings';

const GOALS: readonly { title: string; body: string }[] = [
    { title: 'Empower thousands of businesses', body: 'Give businesses of every size the tools to run, manage and scale with ease.' },
    { title: 'Save time and effort', body: 'Cut the admin around invoicing so you can focus less on the hassle and more on growth.' },
    { title: 'Build a trusted platform', body: 'Keep every invoice compliant and every payment accounted for.' },
];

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

            <Container className="grid gap-6 pt-16 lg:grid-cols-2 lg:pt-28">
                <section className="flex flex-col items-start overflow-hidden rounded-panel bg-tint px-7 pt-9 sm:px-10 lg:px-12 lg:pt-14">
                    <h2 className={halfHeading}>Our mission is to make running your business simple.</h2>
                    <p className="mt-5 max-w-[34rem] text-lg leading-[1.6]">
                        Tools that save you time and help you get paid faster, so you can focus on growth.
                    </p>
                    <div className="mt-auto flex h-88 w-full items-start pt-12"><InvoicePaper /></div>
                </section>
                <section className="relative isolate flex flex-col items-start overflow-hidden rounded-panel bg-ledger px-7 pt-9 text-paper sm:px-10 lg:px-12 lg:pt-14 dark:bg-surface">
                    <OrbitRings className="absolute -right-60 -bottom-72 -z-10 w-[52rem] max-w-none" ringClassName="stroke-brand/40" />
                    <h2 className={`${halfHeading} text-paper`}>Our vision</h2>
                    <p className="mt-5 max-w-[34rem] text-lg leading-[1.6]">
                        A future where every business can find everything it needs to succeed in one place.
                    </p>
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
                </Container>
            </section>
        </SiteLayout>
    );
}
