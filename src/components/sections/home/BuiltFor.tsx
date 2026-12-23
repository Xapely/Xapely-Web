import type { ReactNode } from 'react';
import { PLANS, type Plan } from '../../../content/orbit';
import { PAGE_HREF } from '../../layout/navigation';
import { ClientsPaper } from '../../scenes/Papers';
import { ChatPhone } from '../../scenes/Phone';
import { ButtonLink } from '../../ui/Button';
import { CheckList } from '../../ui/CheckList';
import { Container } from '../../ui/Container';

function plan(key: Plan['key']): Plan {
    const found = PLANS.find(p => p.key === key);
    if (!found) throw new Error(`Unknown plan: ${key}`);
    return found;
}

interface AudienceProps {
    title: string;
    body: string;
    plan: Plan;
    intent: 'primary' | 'navy';
    /** Cropped by the bottom edge of the section. */
    scene: ReactNode;
}

/** Who it's for, and what the plan aimed at them includes (from the same data as the pricing page). */
function Audience({ title, body, plan, intent, scene }: AudienceProps) {
    return (
        <div className="flex h-full flex-col items-start">
            <h3 className="text-[clamp(2rem,3.4vw,3rem)] leading-none font-semibold">{title}</h3>
            <p className="mt-4 max-w-[28rem] text-lg leading-[1.6]">{body}</p>
            <CheckList items={plan.highlights} className="mt-8 mb-10" />
            <ButtonLink to={PAGE_HREF.waitlist} intent={intent} className="mt-auto">Join the waitlist</ButtonLink>
            <div className="mt-12 flex h-88 items-start w-full overflow-hidden px-1 pt-1 lg:mt-16">{scene}</div>
        </div>
    );
}

export function BuiltFor() {
    return (
        <section id="built-for">
            <Container className="pt-16 pb-10 lg:pt-28 lg:pb-14">
                <h2 className="max-w-[18ch] text-[clamp(2.25rem,4.4vw,4rem)] leading-none font-semibold">Less admin. More time for the work that pays.</h2>
                <p className="mt-6 max-w-[38rem] text-lg leading-[1.6]">
                    We’re building Orbit to save you time, reduce stress and help you get paid faster, so you can focus on growth instead of paperwork.
                </p>
            </Container>
            <Container className="pb-16 lg:pb-28">
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="overflow-hidden rounded-panel bg-tint px-7 pt-8 sm:px-10 lg:px-12 lg:pt-12">
                        <Audience
                        title="Freelancers"
                        body="Send polished invoices from your phone between jobs, and know the moment you’re paid."
                        plan={plan('starter')}
                        intent="primary"
                        scene={<ChatPhone />}
                    />
                    </div>
                    <div className="overflow-hidden rounded-panel bg-tint px-7 pt-8 sm:px-10 lg:px-12 lg:pt-12">
                        <Audience
                        title="Small businesses"
                        body="Keep every invoice compliant and every payment tracked as your client list grows."
                        plan={plan('growth')}
                        intent="navy"
                        scene={<ClientsPaper />}
                    />
                    </div>
                </div>
            </Container>
        </section>
    );
}
