import { PAGES } from '../layout/navigation';
import { SiteLayout } from '../layout/SiteLayout';
import { BuiltFor } from '../sections/home/BuiltFor';
import { Hero } from '../sections/home/Hero';
import { HowItWorks } from '../sections/home/HowItWorks';
import { InvoiceContents } from '../sections/home/InvoiceContents';
import { SeePayments } from '../sections/home/SeePayments';
import { WaitlistCta } from '../sections/home/WaitlistCta';

export function HomePage() {
    return (
        <SiteLayout meta={PAGES.home}>
            <Hero />
            <HowItWorks />
            <InvoiceContents />
            <SeePayments />
            <BuiltFor />
            <WaitlistCta />
        </SiteLayout>
    );
}
