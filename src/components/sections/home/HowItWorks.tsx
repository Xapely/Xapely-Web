import { useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '../../../lib/cn';
import { Container } from '../../ui/Container';
import { Icon, type IconName } from '../../ui/Icon';
import { Phone } from '../../scenes/Phone';

interface Note {
    title: string;
    body: string;
}

interface Step {
    title: string;
    body: string;
    /** Set in two columns under the stage. */
    notes: readonly [Note, Note];
    /** Where the invoice sits: with you, on its way, or with your client. Down the stage on phones, across it on larger screens. */
    position: string;
}

const STEPS: readonly Step[] = [
    {
        title: 'Create your invoice',
        body: 'Add your client and what you’re billing for. Orbit builds a branded, compliant invoice in seconds.',
        notes: [
            { title: 'Smart invoicing', body: 'Generate a professional invoice with your business details in seconds. Orbit adds the details your invoice legally needs.' },
            { title: 'Create an invoice in seconds', body: 'Add your items and Orbit adds up the totals on a branded, compliant invoice.' },
        ],
        position: 'translate-y-[9.5rem] lg:translate-y-52 lg:translate-x-6',
    },
    {
        title: 'Send it on WhatsApp or email',
        body: 'Deliver it through the channel your client already uses, so your bill gets seen.',
        notes: [
            { title: 'Easy sharing', body: 'Send invoices on WhatsApp or email, the channels your clients already use, so your bill gets seen.' },
            { title: 'Send it where your clients are', body: 'Share each invoice on WhatsApp or by email in a tap, straight from Orbit.' },
        ],
        position: 'translate-y-[15rem] lg:translate-y-52 lg:translate-x-[calc(50cqw-50%-2rem)]',
    },
    {
        title: 'Get paid',
        body: 'Your client pays by card, USSD or bank transfer, and Orbit records the payment and creates the receipt for you.',
        notes: [
            { title: 'No spreadsheets, no reminders written by hand', body: 'Orbit keeps the whole journey in one place.' },
            { title: 'Secure payments', body: 'Clients pay by card, USSD or bank transfer from the invoice’s payment page, and the money settles to your verified bank account.' },
        ],
        position: 'translate-y-[29.5rem] lg:translate-y-52 lg:translate-x-[calc(100cqw-100%-5.5rem)]',
    },
];

const LINE_ITEMS = [
    { item: 'Logo design', amount: '₦150,000' },
    { item: 'Brand guidelines', amount: '₦90,000' },
    { item: 'VAT (7.5%)', amount: '₦18,000' },
] as const;

const SHEET_STATUS = [
    { label: 'Draft', className: 'bg-mist text-body' },
    { label: 'Sent', className: 'bg-brand-ghost text-brand-strong' },
    { label: 'Paid', className: 'bg-paid-soft text-paid' },
] as const;

const SHEET_FOOT: readonly (readonly { icon: IconName; label: string }[])[] = [
    [{ icon: 'check', label: 'Totals added for you' }],
    [{ icon: 'chat', label: 'WhatsApp' }, { icon: 'mail', label: 'Email' }],
    [{ icon: 'card', label: 'Card' }, { icon: 'ussd', label: 'USSD' }, { icon: 'bank', label: 'Bank transfer' }],
];

/** The sample invoice that travels from you to your client. */
function InvoiceSheet({ step }: { step: number }) {
    return (
        <div aria-hidden="true" className="w-full overflow-hidden rounded-sheet bg-surface p-5 text-sm text-body shadow-sheet ring-1 ring-line">
            <div className="flex items-center gap-3 border-b border-line pb-4">
                <span className="grid size-11 place-items-center rounded-control bg-brand font-display text-lg font-semibold text-on-side">T</span>
                <span className="flex-1">
                    <span className="block font-semibold text-ink">Tola Designs</span>
                    <span className="block text-xs">to Kemi Studio</span>
                </span>
                <span className="grid text-xs font-semibold">
                    {SHEET_STATUS.map((status, index) => (
                        <span key={status.label} className={cn('col-start-1 row-start-1 rounded-full px-2.5 py-1 text-center transition-opacity duration-300', status.className, index === step ? 'opacity-100' : 'opacity-0')}>{status.label}</span>
                    ))}
                </span>
            </div>
            <dl>
                {LINE_ITEMS.map(line => (
                    <div key={line.item} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 max-lg:hidden">
                        <dt>{line.item}</dt>
                        <dd className="text-ink tabular-nums">{line.amount}</dd>
                    </div>
                ))}
                <div className="flex items-baseline justify-between gap-4 pt-4">
                    <dt className="font-semibold text-ink">Total</dt>
                    <dd className="font-display text-[1.75rem] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums">₦258,000</dd>
                </div>
            </dl>
            <div className="mt-4 grid">
                {SHEET_FOOT.map((items, index) => (
                    <div
                        key={index}
                        className={cn('col-start-1 row-start-1 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-brand-strong transition-opacity duration-300', index === step ? 'opacity-100' : 'opacity-0')}
                    >
                        {items.map(item => (
                            <span key={item.label} className="flex items-center gap-1.5">
                                <Icon name={item.icon} className="size-4" />
                                {item.label}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

const OTHER_INVOICES = [
    { client: 'Ada’s Kitchen', number: 'INV-1042', status: 'Paid', className: 'text-paid' },
    { client: 'Bright Prints', number: 'INV-1041', status: 'Sent', className: 'text-brand-strong' },
    { client: 'Mainland Foods', number: 'INV-1038', status: 'Paid', className: 'text-paid' },
    { client: 'Obi & Sons', number: 'INV-1036', status: 'Paid', className: 'text-paid' },
] as const;

const YOUR_STATUS = [
    { label: 'Draft', className: 'text-body' },
    { label: 'Sent', className: 'text-brand-strong' },
    { label: 'Paid', className: 'text-paid' },
] as const;

/** Your side: the invoice list in Orbit, where the new invoice changes status. */
function YourInvoices({ step, className }: { step: number; className?: string }) {
    return (
        <div className={cn('overflow-hidden rounded-sheet bg-surface text-sm text-body ring-1 ring-line', className)}>
            <p className="px-5 pt-5 pb-3 font-display text-lg leading-none font-semibold tracking-[-0.02em] text-ink">Your invoices</p>
            <ul>
                <li className="flex items-center justify-between gap-3 bg-brand-ghost px-5 py-3">
                    <span><span className="block font-semibold text-ink">Kemi Studio</span><span className="block text-xs">INV-1039</span></span>
                    <span className="grid text-right font-semibold">
                        {YOUR_STATUS.map((status, index) => (
                            <span key={status.label} className={cn('col-start-1 row-start-1 transition-opacity duration-300', status.className, index === step ? 'opacity-100 delay-300' : 'opacity-0')}>{status.label}</span>
                        ))}
                    </span>
                </li>
                {OTHER_INVOICES.map(invoice => (
                    <li key={invoice.number} className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
                        <span><span className="block font-semibold text-ink">{invoice.client}</span><span className="block text-xs">{invoice.number}</span></span>
                        <span className={cn('font-semibold', invoice.className)}>{invoice.status}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const CLIENT_MESSAGES = ['No messages yet', 'Your invoice is ready', 'Paid. Here’s your receipt'] as const;

const MESSAGE_STYLE = ['text-body', 'bg-surface font-semibold text-ink ring-1 ring-line', 'bg-paid-soft font-semibold text-paid'] as const;

/** Your client's side: their phone, where the invoice arrives. */
function ClientPhone({ step, className }: { step: number; className?: string }) {
    return (
        <Phone className={className}>
            <div className="flex items-center gap-3 border-b border-line px-5 pt-3 pb-3">
                <span className="grid size-9 place-items-center rounded-control bg-brand font-display font-semibold text-on-side">T</span>
                <span className="font-semibold text-ink">Tola Designs</span>
            </div>
            <div className="grid min-h-[28rem] content-start justify-items-start bg-mist px-4 pt-4">
                {CLIENT_MESSAGES.map((message, index) => (
                    <p key={message} className={cn('col-start-1 row-start-1 rounded-sheet rounded-tl-none px-3.5 py-2 transition-opacity duration-300', MESSAGE_STYLE[index], index === step ? 'opacity-100 delay-300' : 'opacity-0')}>{message}</p>
                ))}
            </div>
        </Phone>
    );
}

/**
 * Three steps, seen from both ends. Your invoice list and your client's phone
 * stay put; choosing a step moves the invoice between them and updates both.
 */
export function HowItWorks() {
    const [active, setActive] = useState(0);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);
    const step = STEPS[active] ?? STEPS[0]!;

    function onKeyDown(event: KeyboardEvent) {
        const last = STEPS.length - 1;
        const next = { ArrowRight: active === last ? 0 : active + 1, ArrowDown: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, ArrowUp: active === 0 ? last : active - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        setActive(next);
        tabs.current[next]?.focus();
    }

    return (
        <section id="how-it-works">
            <Container className="py-16 lg:py-28">
                <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
                    <h2 className="max-w-[16ch] text-[clamp(2.25rem,4.4vw,4rem)] leading-none font-semibold">From invoice to paid in three steps.</h2>
                    <div>
                        <h3 className="text-xl leading-[1.2] font-semibold">Built around how you already get paid</h3>
                        <p className="mt-2 leading-[1.6]">No new habits to learn. Orbit fits the way you talk to clients today, and keeps the record for you.</p>
                    </div>
                </div>

                <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[17rem_1fr] lg:gap-8 xl:grid-cols-[22rem_1fr] xl:gap-10">
                    <div role="tablist" aria-label="How Orbit works" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid gap-2 lg:h-[36rem] lg:grid-rows-3">
                        {STEPS.map((item, index) => {
                            const selected = index === active;
                            return (
                                <button
                                    key={item.title}
                                    ref={node => { tabs.current[index] = node; }}
                                    type="button"
                                    role="tab"
                                    id={`step-${index + 1}`}
                                    aria-selected={selected}
                                    aria-controls="step-panel"
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => setActive(index)}
                                    className={cn(
                                        'group flex cursor-pointer flex-col rounded-sheet p-5 text-left transition-colors duration-300 active:opacity-80 lg:justify-center xl:p-6',
                                        selected ? 'bg-tint' : 'hover:bg-mist',
                                    )}
                                >
                                    <span className={cn('flex gap-3 font-display text-xl leading-[1.2] font-semibold tracking-[-0.02em]', selected ? 'text-ink' : 'text-muted group-hover:text-ink')}>
                                        <span className={cn('tabular-nums', selected && 'text-brand-strong')}>{index + 1}</span>
                                        {item.title}
                                    </span>
                                    <span className={cn('mt-2 pl-6 leading-[1.6] lg:block', selected ? 'block' : 'hidden')}>{item.body}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div id="step-panel" role="tabpanel" aria-labelledby={`step-${active + 1}`} className="min-w-0">
                        <div aria-hidden="true" className="@container relative h-[44.5rem] overflow-hidden rounded-panel bg-tint lg:h-[36rem]">
                            <YourInvoices step={active} className="absolute top-5 right-5 left-5 max-lg:h-52 lg:top-8 lg:right-auto lg:left-8 lg:w-64 xl:w-80" />
                            <ClientPhone step={active} className="absolute top-[18.5rem] left-1/2 -ml-36 lg:top-8 lg:right-8 lg:left-auto lg:ml-0" />
                            <div data-invoice className={cn('absolute top-0 left-1/2 -ml-32 w-64 transition-transform duration-[850ms] ease-cross lg:left-8 lg:ml-0 lg:w-72', step.position)}>
                                <InvoiceSheet step={active} />
                            </div>
                        </div>
                        <div className="mt-8 grid content-start gap-8 sm:min-h-32 sm:grid-cols-2 sm:gap-10">
                            {step.notes.map(note => (
                                <div key={note.title}>
                                    <h3 className="text-xl leading-[1.2] font-semibold">{note.title}</h3>
                                    <p className="mt-2 leading-[1.6]">{note.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}