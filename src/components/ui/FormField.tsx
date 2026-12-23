import { useId, type ReactNode } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/cn';

/** Shared look for text inputs, selects and textareas. */
export const fieldControl = cva(
    'w-full rounded-control bg-surface px-4 text-base text-ink outline-none ring-1 ring-field-line ring-inset placeholder:text-muted hover:ring-ink focus:ring-2 focus:ring-brand-strong',
    {
        variants: {
            multiline: { true: 'min-h-32 resize-y py-3 leading-[1.6]', false: 'h-12' },
            invalid: { true: 'ring-2 ring-error hover:ring-error' },
        },
        defaultVariants: { multiline: false },
    },
);

interface FormFieldProps {
    label: string;
    error?: string | undefined;
    className?: string;
    /** Receives the ids to wire onto the control for labelling and error text. */
    children: (ids: { id: string; describedBy: string | undefined }) => ReactNode;
}

export function FormField({ label, error, className, children }: FormFieldProps) {
    const id = useId();
    const errorId = `${id}-error`;

    return (
        <div className={cn('flex flex-col gap-2', className)}>
            <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
            {children({ id, describedBy: error ? errorId : undefined })}
            {error && <p id={errorId} className="text-sm font-medium text-error">{error}</p>}
        </div>
    );
}
