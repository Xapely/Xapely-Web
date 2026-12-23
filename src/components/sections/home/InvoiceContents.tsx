import { InvoicePaper } from '../../scenes/Papers';
import { CheckList } from '../../ui/CheckList';
import { Container } from '../../ui/Container';

const CONTENTS = [
    'Your business name, logo and contact details',
    'The details your invoice legally needs',
    'Clear line items, totals and due date',
    'A payment page for card, USSD or bank transfer',
] as const;

/** What every invoice carries, beside a finished one. */
export function InvoiceContents() {
    return (
        <section id="features" className="scroll-mt-20">
            <Container className="grid gap-10 pb-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:pb-28">
                <div>
                    <h2 className="text-[clamp(2.25rem,3.8vw,3.5rem)] leading-none font-semibold">Everything an invoice needs, and nothing it doesn’t.</h2>
                    <p className="mt-6 max-w-[32rem] text-lg leading-[1.6]">
                        Orbit takes care of the paperwork on every invoice, so your time goes into the next sale instead of the last one.
                    </p>
                    <h3 className="mt-10 text-xl leading-[1.2] font-semibold">On every Orbit invoice</h3>
                    <CheckList items={CONTENTS} className="mt-4" />
                </div>
                <div className="grid place-items-center rounded-panel bg-tint px-4 py-10 sm:px-10 lg:order-first lg:py-14">
                    <InvoicePaper />
                </div>
            </Container>
        </section>
    );
}
