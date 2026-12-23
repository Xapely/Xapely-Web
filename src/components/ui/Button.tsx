import type { ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Link, type LinkProps } from 'react-router';
import { cn } from '../../lib/cn';

const buttonStyles = cva(
    [
        'inline-flex items-center justify-center gap-2 rounded-control font-body font-semibold whitespace-nowrap',
        'transition-transform duration-200 ease-spring active:scale-[0.97]',
        'disabled:pointer-events-none disabled:opacity-60',
    ],
    {
        variants: {
            intent: {
                /** The main action. */
                primary: 'bg-brand-press text-paper hover:bg-brand-deep',
                /** A second strong action beside or near a primary one. */
                navy: 'bg-ink text-page hover:bg-ink/85',
                outline: 'bg-page text-ink ring-1 ring-field-line ring-inset hover:bg-mist',
            },
            size: {
                sm: 'h-10 px-4 text-sm',
                md: 'h-12 px-5 text-base',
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
