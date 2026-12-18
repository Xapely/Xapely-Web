import type { ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Link, type LinkProps } from 'react-router';
import { cn } from '../../lib/cn';

const buttonStyles = cva(
    [
        'inline-flex items-center justify-center gap-2 rounded-control font-body font-semibold whitespace-nowrap',
        'transition-transform duration-200 ease-spring active:scale-[0.97]',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'disabled:pointer-events-none disabled:opacity-60',
    ],
    {
        variants: {
            intent: {
                primary: 'bg-brand text-paper shadow-brand hover:bg-brand-press focus-visible:outline-brand',
                dark: 'bg-ink text-page hover:bg-ink/85 focus-visible:outline-ink',
                light: 'bg-paper text-ledger hover:bg-paper/90 focus-visible:outline-paper',
                subtle: 'bg-surface text-ink shadow-inset-line hover:bg-brand-ghost focus-visible:outline-brand',
                onDark: 'bg-paper/10 text-paper ring-1 ring-paper/20 hover:bg-paper/15 focus-visible:outline-paper',
            },
            size: {
                sm: 'h-10 px-4 text-sm',
                md: 'h-12 px-5 text-[0.9375rem]',
            },
        },
        defaultVariants: { intent: 'primary', size: 'md' },
    },
);

type ButtonVariants = VariantProps<typeof buttonStyles>;

export function Button({ className, intent, size, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariants) {
    return <button type={type} className={cn(buttonStyles({ intent, size }), className)} {...props} />;
}

/** A link to another page on the site, styled as a button. */
export function ButtonLink({ className, intent, size, ...props }: LinkProps & ButtonVariants) {
    return <Link className={cn(buttonStyles({ intent, size }), className)} {...props} />;
}
