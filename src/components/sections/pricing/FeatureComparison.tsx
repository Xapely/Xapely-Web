import { Fragment } from 'react';
import { FEATURE_GROUPS, PLANS } from '../../../content/orbit';
import { cn } from '../../../lib/cn';
import { Container } from '../../ui/Container';
import { Icon } from '../../ui/Icon';

/** Closed until asked for: the plan columns answer most questions. Narrow enough for a 320px phone, so the page scrolls and the plan names can stay in view. */
export function FeatureComparison() {
    return (
        <section id="compare" className="scroll-mt-16 bg-page py-12 lg:py-20">
            <Container>
                <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sheet border border-line px-6 py-5 hover:bg-mist active:opacity-80 [&::-webkit-details-marker]:hidden">
                        <h2 className="text-2xl leading-tight font-semibold">Compare every feature</h2>
                        <Icon name="chevronDown" className="size-6 shrink-0 text-ink transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <table className="mt-6 w-full table-fixed border-separate border-spacing-0 text-left">
                        <caption className="sr-only">Orbit features by plan</caption>
                        <colgroup>
                            <col className="w-[40%] sm:w-1/2" />
                            {PLANS.map(plan => <col key={plan.key} />)}
                        </colgroup>
                        <thead>
                            <tr>
                                <th scope="col" className="sticky top-16 z-10 border-b-2 border-ink bg-page py-4 font-semibold text-ink">Feature</th>
                                {PLANS.map(plan => (
                                    <th key={plan.key} scope="col" className={cn('sticky top-16 z-10 border-b-2 border-ink py-4 text-center text-[0.8125rem] font-semibold sm:text-base', plan.featured ? 'rounded-t-control bg-tint text-ink' : 'bg-page text-ink')}>
                                        {plan.name}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        {FEATURE_GROUPS.map(group => (
                            <tbody key={group.id}>
                                <tr>
                                    <th scope="rowgroup" colSpan={PLANS.length + 1} className="border-b border-line pt-10 pb-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                                        {group.title}
                                    </th>
                                </tr>
                                {group.features.map(feature => (
                                    <tr key={feature.name}>
                                        <th scope="row" className="border-b border-line py-3.5 pr-3 text-[0.9375rem] leading-[1.4] font-normal sm:text-base">{feature.name}</th>
                                        {PLANS.map(plan => (
                                            <td key={plan.key} className={cn('border-b border-line py-3.5 text-center', plan.featured && 'bg-tint')}>
                                                {feature.plans.includes(plan.key) ? (
                                                    <Fragment>
                                                        <Icon name="check" className="mx-auto size-5 text-brand-strong" />
                                                        <span className="sr-only">Included</span>
                                                    </Fragment>
                                                ) : (
                                                    <span className="sr-only">Not included</span>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        ))}
                    </table>
                </details>
            </Container>
        </section>
    );
}
