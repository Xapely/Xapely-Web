import { useState } from 'react';
import { PLANS } from '../../content/orbit';
import { PAGES } from '../layout/navigation';
import { SiteLayout } from '../layout/SiteLayout';
import { BillingToggle, type BillingPeriod } from '../sections/pricing/BillingToggle';
import { FeatureComparison } from '../sections/pricing/FeatureComparison';
import { PlanColumn } from '../sections/pricing/PlanColumn';
import { Container } from '../ui/Container';

export function PricingPage() {
    const [period, setPeriod] = useState<BillingPeriod>('monthly');

    return (
        <SiteLayout meta={PAGES.pricing}>
            <section className="bg-page pt-12 pb-10 lg:pt-20 lg:pb-14">
                <Container className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-20">
                    <h1 className="text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98] font-semibold">Start free. Pay when your business grows.</h1>
                    <div>
                        <p className="max-w-[32rem] text-lg leading-[1.6]">
                            Draft pricing, in naira. Final prices are announced at launch.
                        </p>
                        <div className="mt-6">
                            <BillingToggle period={period} onChange={setPeriod} />
                        </div>
                    </div>
                </Container>
            </section>

            <section aria-label="Plans" className="bg-page">
                <Container>
                    <div className="grid lg:grid-cols-3">
                        {PLANS.map(plan => <PlanColumn key={plan.key} plan={plan} period={period} />)}
                    </div>
                </Container>
            </section>
            <FeatureComparison />
        </SiteLayout>
    );
}
