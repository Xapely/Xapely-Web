import { Container } from '../../ui/Container';
import { OrbitRings } from '../../ui/OrbitRings';
import { WaitlistForm } from '../../waitlist/WaitlistForm';

export function WaitlistCta() {
    return (
        <section id="waitlist" className="bg-page pb-16 lg:pb-28">
            <Container>
                <div className="night relative isolate grid gap-10 overflow-hidden rounded-panel px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:p-16">
                    <OrbitRings className="absolute -right-72 -bottom-80 -z-10 w-[46rem] max-w-none" ringClassName="stroke-brand/40" />
                    <div>
                        <h2 className="text-[clamp(2.25rem,4.4vw,4rem)] leading-none font-semibold">Be first in line when Orbit opens.</h2>
                        <p className="mt-6 max-w-[30rem] text-lg leading-[1.6]">
                            Join the waitlist and we’ll email you the moment Orbit is ready, before we open it to everyone.
                        </p>
                    </div>
                    <div className="lg:pt-2">
                        <WaitlistForm source="landing_closing" note="We’ll only use your details to tell you when Orbit opens." />
                    </div>
                </div>
            </Container>
        </section>
    );
}
