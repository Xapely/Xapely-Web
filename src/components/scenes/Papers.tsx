import { cn } from '../../lib/cn';

const LINES = [['Logo design', '₦150,000'], ['Brand guidelines', '₦90,000']] as const;
const SUMS = [['Subtotal', '₦240,000'], ['VAT (7.5%)', '₦18,000']] as const;

/** A finished invoice, as a sheet of paper. Sample data only. */
export function InvoicePaper({ className }: { className?: string }) {
    return (
        <div aria-hidden="true" className={cn('w-full max-w-104 rounded-sheet bg-surface p-7 text-sm text-body shadow-sheet ring-1 ring-line', className)}>
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-control bg-brand font-display text-lg font-semibold text-on-side">T</span>
                    <span>
                        <span className="block font-semibold text-ink">Tola Designs</span>
                        <span className="block text-xs">Lagos</span>
                    </span>
                </div>
                <span className="text-right">
                    <span className="block font-display text-xl leading-none font-semibold tracking-[-0.02em] text-ink">Invoice</span>
                    <span className="mt-1 block text-xs tabular-nums">INV-1039</span>
                </span>
            </div>
            <div className="mt-6 flex justify-between border-y border-line py-3">
                <span><span className="block text-xs">Billed to</span><span className="font-semibold text-ink">Kemi Studio</span></span>
                <span className="text-right"><span className="block text-xs">Due</span><span className="font-semibold text-ink">24 October</span></span>
            </div>
            <dl className="mt-1">
                {LINES.map(([item, amount]) => <div key={item} className="flex justify-between border-b border-line py-3"><dt>{item}</dt><dd className="text-ink tabular-nums">{amount}</dd></div>)}
                {SUMS.map(([item, amount]) => <div key={item} className="flex justify-between pt-3"><dt>{item}</dt><dd className="text-ink tabular-nums">{amount}</dd></div>)}
                <div className="-mx-7 mt-5 -mb-7 flex items-baseline justify-between rounded-b-sheet border-t border-line bg-mist px-7 py-5 text-ink">
                    <dt className="font-semibold">Total</dt>
                    <dd className="font-display text-[2rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">₦258,000</dd>
                </div>
            </dl>
        </div>
    );
}

const CLIENTS = [
    { name: 'Ada’s Kitchen', invoices: '4 invoices', owes: 'Paid up', paid: true },
    { name: 'Bright Prints', invoices: '2 invoices', owes: '₦86,000', paid: false },
    { name: 'Kemi Studio', invoices: '3 invoices', owes: '₦258,000', paid: false },
    { name: 'Mainland Foods', invoices: '6 invoices', owes: 'Paid up', paid: true },
    { name: 'Obi & Sons', invoices: '1 invoice', owes: 'Paid up', paid: true },
] as const;

/** The client list, with what each one owes. Sample data only. */
export function ClientsPaper({ className }: { className?: string }) {
    return (
        <div aria-hidden="true" className={cn('w-full max-w-104 rounded-sheet bg-surface p-7 text-sm text-body shadow-sheet', className)}>
            <div className="flex items-baseline justify-between">
                <p className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">Clients</p>
                <p className="text-xs">Outstanding</p>
            </div>
            <ul className="mt-3">
                {CLIENTS.map(client => (
                    <li key={client.name} className="flex items-center gap-3 border-t border-line py-3">
                        <span className="grid size-9 place-items-center rounded-full bg-brand-ghost font-semibold text-brand-strong">{client.name[0]}</span>
                        <span className="flex-1">
                            <span className="block font-semibold text-ink">{client.name}</span>
                            <span className="block text-xs text-muted">{client.invoices}</span>
                        </span>
                        <span className={cn('font-semibold tabular-nums', client.paid ? 'text-paid' : 'text-ink')}>{client.owes}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
