import { NOT_FOUND_META, PAGE_HREF } from '../layout/navigation';
import { SiteLayout } from '../layout/SiteLayout';
import { ButtonLink } from '../ui/Button';
import { Split } from '../ui/Split';

export function NotFoundPage() {
    return (
        <SiteLayout meta={NOT_FOUND_META}>
            <Split
                className="lg:min-h-[60svh] lg:items-center"
                yours={<h1 className="max-w-[10ch] text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98] font-semibold">This page isn’t here.</h1>}
                theirs={
                    <>
                        <p className="max-w-[30rem] text-xl leading-[1.55]">
                            The link may be out of date, or the address may have a typo. Everything about Orbit starts on the homepage.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <ButtonLink to={PAGE_HREF.home} intent="navy">Go to the homepage</ButtonLink>
                            <ButtonLink to={PAGE_HREF.waitlist} intent="outline">Join the waitlist</ButtonLink>
                        </div>
                    </>
                }
            />
        </SiteLayout>
    );
}
