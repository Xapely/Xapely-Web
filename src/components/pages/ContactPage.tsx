import { SiteLayout } from '../layout/SiteLayout';
import { CONTACT_EMAIL, PAGES } from '../layout/navigation';
import { ContactForm } from '../sections/contact/ContactForm';
import { Split } from '../ui/Split';

export function ContactPage() {
    return (
        <SiteLayout meta={PAGES.contact}>
            <Split
                className="lg:!grid-cols-[58fr_42fr]"
                theirsClassName="lg:self-start"
                yours={
                    <div className="max-w-[40rem]">
                        <h1 className="text-[clamp(2.75rem,5.2vw,4.75rem)] leading-[0.98] font-semibold">Talk to the Xapely team</h1>
                        <p className="mt-6 max-w-[34rem] text-lg leading-[1.6]">Questions about Orbit, pricing or working with us? Send us a note and we’ll get back to you.</p>
                        <div className="mt-10">
                            <ContactForm />
                        </div>
                    </div>
                }
                theirs={
                    <div>
                        <h2 className="text-2xl font-semibold">Email us</h2>
                        <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 inline-block rounded-control font-display text-[clamp(1.75rem,2.9vw,2.75rem)] leading-tight font-semibold tracking-[-0.03em] text-ink underline decoration-2 underline-offset-8 hover:decoration-4 active:opacity-80">
                            {CONTACT_EMAIL}
                        </a>
                        <p className="mt-6 max-w-[24rem] text-lg leading-[1.6]">We work remotely, so email is the quickest way to reach us.</p>
                    </div>
                }
            />
        </SiteLayout>
    );
}
