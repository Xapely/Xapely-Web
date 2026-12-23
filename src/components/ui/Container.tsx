import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

/** Page-width wrapper: 76rem of content, on the same edges as the two halves of a Split. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn('mx-auto w-full max-w-[79rem] px-6 sm:px-10 lg:px-6', className)} {...props} />;
}
