import { OrbitDashboard } from '../../scenes/OrbitDashboard';
import { PayPhone } from '../../scenes/Phone';
import { OrbitRings } from '../../ui/OrbitRings';
import { Container } from '../../ui/Container';

/** Both screens at once: your dashboard, and the page your client pays on. */
export function SeePayments() {
    return (
        <section className="relative isolate overflow-hidden bg-ledger text-paper">
            <OrbitRings className="absolute -top-60 -right-60 -z-10 w-[70rem] max-w-none" ringClassName="stroke-brand/35" dotClassName="fill-brand max-lg:hidden" />
            <Container className="grid gap-12 pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:pt-28">
                <div>
                    <h2 className="text-[clamp(2.25rem,4.4vw,4rem)] leading-none font-semibold text-paper">See every payment as it lands</h2>
                    <p className="mt-6 max-w-[26rem] text-lg leading-[1.6]">
                        Track what’s paid, pending and overdue in real time, without chasing anyone for an update.
                    </p>
                    <p className="mt-6 text-sm">Screens shown with sample data.</p>
                </div>
                <div role="img" aria-label="Orbit’s dashboard with payments collected this month and recent invoices, beside the payment page a client sees on their phone." className="relative h-[27rem] sm:h-[34rem]">
                    <OrbitDashboard className="absolute top-0 left-0 w-full min-w-[20rem] sm:w-[48rem] lg:left-32" />
                    <PayPhone className="absolute top-56 -left-2 hidden md:block lg:left-0" />
                </div>
            </Container>
        </section>
    );
}
