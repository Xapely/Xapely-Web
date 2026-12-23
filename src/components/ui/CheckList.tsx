import { cn } from '../../lib/cn';
import { Icon } from './Icon';

/** What's included. Marks take the text colour, so the list works on either side. */
export function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
    return (
        <ul className={cn('space-y-3', className)}>
            {items.map(item => (
                <li key={item} className="flex items-start gap-3 leading-[1.5]">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0" />
                    {item}
                </li>
            ))}
        </ul>
    );
}
