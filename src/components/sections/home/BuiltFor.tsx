import type { ReactNode } from 'react';
import { PAGE_HREF } from '../../layout/navigation';
import { ClientsPaper } from '../../scenes/Papers';
import { ChatPhone } from '../../scenes/Phone';
import { ButtonLink } from '../../ui/Button';
import { Container } from '../../ui/Container';

interface AudienceProps {
    title: string;
    body: string;
    /** Cropped by the bottom edge of the panel. */
    scene: ReactNode;
}

function Audience({ title, body, scene }: AudienceProps) {
    return (
        <div className="overflow-hidden rounded-panel bg-tint px-7 pt-8 sm:px-10 lg:px-12 lg:pt-12">
            <h3 className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-semibold">{title}</h3>
            <p className="mt-4 max-w-[28rem] text-lg leading-[1.6]">{body}</p>
            <div className="mt-10 flex h-88 w-full items-start justify-center overflow-hidden px-1 pt-1">{scene}</div>
        </div>
    );
}

/** Who it's for. What each plan includes is on the pricing page. */
export function BuiltFor() {
    return (
        <section id="built-for">
            <Container className="py-16 lg:py-28">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <h2 className="max-w-[18ch] text-[clamp(2.25rem,4.4vw,4rem)] leading-none font-semibold">Less admin. More time for the work that pays.</h2>
                    <ButtonLink to={PAGE_HREF.pricing} intent="outline">See pricing</ButtonLink>
                </div>
                <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2">
                    <Audience title="Freelancers" body="Send polished invoices from your phone between jobs." scene={<ChatPhone />} />
                    <Audience title="Small businesses" body="Keep every payment tracked as your client list grows." scene={<ClientsPaper />} />
                </div>
            </Container>
        </section>
    );
}