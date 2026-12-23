import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface SplitProps {
    id?: string;
    label?: string;
    /** Plain text on the page. */
    yours: ReactNode;
    /** The soft rounded panel. */
    theirs: ReactNode;
    className?: string;
    yoursClassName?: string;
    theirsClassName?: string;
}

/** Text on the left, a soft panel on the right. They stack on phones. */
export function Split({ id, label, yours, theirs, className, yoursClassName, theirsClassName }: SplitProps) {
    return (
        <section id={id} aria-label={label} className={cn('split', className)}>
            <div className={cn('side-yours', yoursClassName)}>{yours}</div>
            <div className={cn('side-theirs', theirsClassName)}>{theirs}</div>
        </section>
    );
}
