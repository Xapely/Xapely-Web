import { PAGES } from '../layout/navigation';
import { SiteLayout } from '../layout/SiteLayout';
import { BuiltFor } from '../sections/home/BuiltFor';
import { Hero } from '../sections/home/Hero';
import { HowItWorks } from '../sections/home/HowItWorks';
import { SeePayments } from '../sections/home/SeePayments';

export function HomePage() {
    return (
        <SiteLayout meta={PAGES.home}>
            <Hero />
            <HowItWorks />
            <SeePayments />
            <BuiltFor />
        </SiteLayout>
    );
}
