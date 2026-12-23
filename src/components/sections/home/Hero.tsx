import { WaitlistForm } from '../../waitlist/WaitlistForm';
import { OrbitRings } from '../../ui/OrbitRings';
import { LiveInvoice } from './LiveInvoice';

const CHANNELS = ['WhatsApp', 'Email', 'Card', 'USSD', 'Bank transfer'] as const;

/**
 * The offer on the left, one invoice going from draft to paid on the right. On
 * phones the invoice comes straight after the headline, so the animation is on
 * the first screen.
 */
export function Hero() {
    return (
        <section className="overflow-hidden bg-tint"><div className="mx-auto grid max-w-[79rem] lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr]">
            <div className="px-6 pt-10 pb-8 sm:px-10 lg:col-start-1 lg:row-start-1 lg:pt-16 lg:pb-0 lg:pl-6">
                <h1 className="max-w-[11ch] text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98] font-semibold sm:max-w-none lg:max-w-[11ch]">
                    Invoice in seconds. Get paid without the chase.
                </h1>
            </div>

            <div className="relative isolate px-6 py-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:grid lg:items-center lg:px-0 lg:py-16">
                <OrbitRings className="absolute top-1/2 left-1/2 -z-10 w-[46rem] max-w-none -translate-x-1/2 -translate-y-1/2 lg:left-[56%] lg:w-[50rem]" ringClassName="stroke-brand/30" />
                <LiveInvoice />
            </div>

            <div className="px-6 pt-8 pb-14 sm:px-10 lg:col-start-1 lg:row-start-2 lg:pt-7 lg:pb-14 lg:pl-6">
                <p className="max-w-[34rem] text-lg leading-[1.6]">
                    Orbit is invoicing from Xapely. Create compliant invoices, send them on WhatsApp or email, and collect payment by card, USSD or bank transfer, all in one place.
                </p>
                <p className="mt-6 font-semibold text-ink">Orbit opens to the public soon</p>
                <div className="mt-3 max-w-[29rem]">
                    <WaitlistForm source="landing_hero" note="We’ll only use your details to tell you when Orbit opens." />
                </div>
                <div className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.9375rem]">
                    <span>Works with</span>
                    <ul className="flex flex-wrap gap-x-5 gap-y-1 font-semibold text-ink" aria-label="Works with">
                        {CHANNELS.map(channel => <li key={channel}>{channel}</li>)}
                    </ul>
                </div>
            </div>
        </div></section>
    );
}
