import { cn } from '../../lib/cn';

const MONTHS = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'] as const;
const LINE = 'M0 118 C40 112 50 100 80 102 S130 108 160 98 S210 72 240 74 S290 60 320 52 S370 24 400 18';

/** Decorative sample of Orbit's payments overview. One series, so only the latest month is labelled. */
export function PaymentsChart({ className }: { className?: string }) {
    return (
        <div aria-hidden="true" className={cn('p-5', className)}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1.7fr_1fr_1fr]">
                <div className="col-span-2 rounded-sheet bg-brand p-4 text-on-side sm:col-span-1">
                    <p className="text-xs font-medium">Collected this month</p>
                    <p className="mt-2 font-display text-[1.875rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">₦1,876,580</p>
                    <p className="mt-2 text-xs font-medium">24 invoices paid</p>
                </div>
                <div className="rounded-sheet p-4 ring-1 ring-line">
                    <p className="text-xs">Pending</p>
                    <p className="mt-2 font-display text-2xl leading-none font-semibold text-ink tabular-nums">6</p>
                </div>
                <div className="rounded-sheet p-4 ring-1 ring-line">
                    <p className="text-xs">Overdue</p>
                    <p className="mt-2 font-display text-2xl leading-none font-semibold text-ink tabular-nums">2</p>
                </div>
            </div>
            <div className="relative mt-6 h-36 pr-3">
                <svg viewBox="0 0 400 140" className="h-full w-full" preserveAspectRatio="none">
                    <path d={`${LINE} L400 140 L0 140 Z`} fill="var(--color-brand-ghost)" />
                    <path d={LINE} fill="none" stroke="var(--color-brand)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
                {/* The latest month: 18/140 of the way down, at the right-hand end of the line. */}
                <span className="absolute top-[12.9%] right-3 size-3 translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-2 ring-surface" />
                <span className="absolute top-0 right-8 rounded-control bg-ledger px-2.5 py-1 text-xs font-semibold text-paper tabular-nums">₦1,876,580</span>
            </div>
            <div className="mt-2 flex justify-between pr-1 text-[0.6875rem] text-muted">
                {MONTHS.map(month => <span key={month}>{month}</span>)}
            </div>
        </div>
    );
}
