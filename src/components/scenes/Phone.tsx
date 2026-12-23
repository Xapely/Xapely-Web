import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from '../ui/Icon';

/** A phone, drawn flat. Crop it by giving the parent a height and overflow-hidden. */
export function Phone({ className, children }: { className?: string; children: ReactNode }) {
    return (
        <div aria-hidden="true" className={cn('w-72 rounded-[2.25rem] bg-ledger-frame p-2.5 shadow-sheet ring-1 ring-paper/20', className)}>
            <div className="relative min-h-[33rem] overflow-hidden rounded-[1.7rem] bg-surface pt-9 text-sm text-body">
                <span className="absolute top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 rounded-full bg-ledger-frame" />
                {children}
            </div>
        </div>
    );
}

const METHODS: readonly { icon: IconName; label: string; note: string }[] = [
    { icon: 'card', label: 'Card', note: 'Debit or credit card' },
    { icon: 'bank', label: 'Bank transfer', note: 'From your banking app' },
    { icon: 'ussd', label: 'USSD', note: 'Dial a code, no internet' },
];

/** What a client sees: the payment page behind every Orbit invoice. Sample data only. */
export function PayPhone({ className }: { className?: string }) {
    return (
        <Phone className={className}>
            <div className="px-5 pt-4 pb-5">
                <p className="text-xs">Invoice from</p>
                <p className="font-semibold text-ink">Tola Designs</p>
                <p className="mt-5 text-xs">Amount due</p>
                <p className="mt-1 font-display text-[2rem] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums">₦258,000</p>
            </div>
            <div className="min-h-[24rem] border-t border-line bg-mist px-4 pt-5">
                <p className="px-1 font-display text-xl leading-[1.1] font-semibold tracking-[-0.02em] text-ink">Pay Tola Designs</p>
                <ul className="mt-4 divide-y divide-line rounded-sheet bg-surface px-3 ring-1 ring-line">
                    {METHODS.map(method => (
                        <li key={method.label} className="flex items-center gap-3 py-3">
                            <span className="grid size-9 place-items-center rounded-control bg-brand-ghost text-brand-strong"><Icon name={method.icon} className="size-4.5" /></span>
                            <span>
                                <span className="block font-semibold text-ink">{method.label}</span>
                                <span className="block text-xs text-muted">{method.note}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </Phone>
    );
}

/** An invoice arriving in a chat. Sample data only. */
export function ChatPhone({ className }: { className?: string }) {
    return (
        <Phone className={className}>
            <div className="flex items-center gap-3 border-b border-line px-5 pt-3 pb-3">
                <span className="grid size-9 place-items-center rounded-full bg-brand font-semibold text-on-side">KS</span>
                <span className="font-semibold text-ink">Kemi Studio</span>
            </div>
            <div className="flex min-h-[28rem] flex-col gap-3 bg-mist px-4 pt-5">
                <div className="ml-auto w-[88%] rounded-sheet rounded-tr-none bg-surface p-3.5 ring-1 ring-line">
                    <p className="flex items-center gap-2 font-semibold text-ink"><Icon name="invoice" className="size-4.5 text-brand-strong" />Invoice INV-1039</p>
                    <p className="mt-2 font-display text-2xl leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums">₦258,000</p>
                    <p className="mt-1.5 text-xs">Logo design and brand guidelines</p>
                    <p className="mt-3 rounded-control bg-brand-press py-2 text-center font-semibold text-paper">Pay this invoice</p>
                </div>
                <p className="w-fit rounded-sheet rounded-tl-none bg-surface px-3.5 py-2.5 text-ink ring-1 ring-line">Got it, paying now</p>
                <p className="ml-auto flex w-fit items-center gap-2 rounded-sheet rounded-tr-none bg-paid-soft px-3.5 py-2.5 font-semibold text-paid"><Icon name="check" className="size-4" />₦258,000 received</p>
            </div>
        </Phone>
    );
}
