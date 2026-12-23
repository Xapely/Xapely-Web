import { cn } from '../../../lib/cn';

export type BillingPeriod = 'monthly' | 'annual';

interface BillingToggleProps {
    period: BillingPeriod;
    onChange: (period: BillingPeriod) => void;
}

const OPTIONS: readonly { value: BillingPeriod; label: string; note?: string }[] = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'annual', label: 'Annually', note: '2 months free' },
];

export function BillingToggle({ period, onChange }: BillingToggleProps) {
    return (
        <fieldset className="inline-grid grid-cols-[auto_auto] rounded-control ring-1 ring-field-line ring-inset">
            <legend className="sr-only">Billing period</legend>
            {OPTIONS.map(option => (
                <label
                    key={option.value}
                    className={cn(
                        'flex min-h-12 cursor-pointer flex-wrap items-center gap-x-2 rounded-control px-5 py-2 font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-strong',
                        period === option.value ? 'bg-brand-press text-paper' : 'text-ink hover:bg-mist',
                    )}
                >
                    <input type="radio" name="billing-period" value={option.value} checked={period === option.value} onChange={() => onChange(option.value)} className="sr-only" />
                    {option.label}
                    {option.note && <span className="text-sm font-medium">{option.note}</span>}
                </label>
            ))}
        </fieldset>
    );
}
