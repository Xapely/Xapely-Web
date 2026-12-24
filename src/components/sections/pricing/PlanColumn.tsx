import { Link } from 'react-router';
import type { Plan } from '../../../content/orbit';
import { cn } from '../../../lib/cn';
import { PAGE_HREF } from '../../layout/navigation';
import { CheckList } from '../../ui/CheckList';
import type { BillingPeriod } from './BillingToggle';

const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

function PriceLine({ plan, period }: { plan: Plan; period: BillingPeriod }) {
    if (!plan.price) {
        return (
            <>
                <p className="font-display text-[clamp(2.5rem,3.6vw,3.5rem)] leading-none font-semibold tracking-[-0.03em] text-ink">Custom</p>
                <p className="mt-3">Priced for your invoice volume</p>
            </>
        );
    }

    if (plan.price.monthly === 0) {
        return (
            <>
                <p className="font-display text-[clamp(2.5rem,3.6vw,3.5rem)] leading-none font-semibold tracking-[-0.03em] text-ink">Free</p>
                <p className="mt-3">No monthly fee</p>
            </>
        );
    }

    const perMonth = period === 'annual' ? Math.round(plan.price.annual / 12) : plan.price.monthly;

    return (
        <>
            <p className="font-display text-[clamp(2.5rem,3.6vw,3.5rem)] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums">
                {naira.format(perMonth)}
                <span className="text-xl font-medium tracking-normal"> / month</span>
            </p>
            <p className="mt-3 tabular-nums">
                {period === 'annual' ? `Billed ${naira.format(plan.price.annual)} a year` : 'Billed monthly'}
            </p>
        </>
    );
}

/** One column of the price list. The plan for growing businesses sits on a navy panel. */
export function PlanColumn({ plan, period }: { plan: Plan; period: BillingPeriod }) {
    return (
        <article
            className={cn(
                'flex flex-col items-start px-6 py-10 sm:px-10 lg:px-8 xl:px-10',
                plan.featured ? 'night rounded-panel text-body' : 'text-ink lg:first:pl-0 lg:last:pr-0',
            )}
        >
            <h2 className="text-[1.75rem] leading-none font-semibold">{plan.name}</h2>
            <p className="mt-3 max-w-[22rem] leading-[1.5] lg:min-h-12">{plan.description}</p>
            <div className="mt-8">
                <PriceLine plan={plan} period={period} />
            </div>
            <CheckList items={plan.highlights} className="mt-8" />
            {plan.cta && (
                <Link to={PAGE_HREF[plan.cta.page]} className="mt-8 rounded-control font-semibold text-brand-strong underline decoration-2 underline-offset-4 hover:decoration-4 active:text-ink">
                    {plan.cta.label}
                </Link>
            )}
        </article>
    );
}
