import { useId, useState, type FormEvent } from 'react';
import { cn } from '../../lib/cn';
import { EMAIL_PATTERN } from '../../lib/email';
import { NAME_MAX_LENGTH, normalizeName, type WaitlistSource } from '../../lib/waitlist-api';
import { Button } from '../ui/Button';
import { fieldControl } from '../ui/FormField';
import { Icon } from '../ui/Icon';
import { useWaitlist } from './WaitlistProvider';

type FieldName = 'name' | 'email';

interface ValidationError {
    field: FieldName;
    message: string;
}

function validate(name: string, email: string): ValidationError | null {
    if (!normalizeName(name)) return { field: 'name', message: 'Enter your name.' };
    if (!EMAIL_PATTERN.test(email.trim())) return { field: 'email', message: 'Enter an email address like name@business.com.' };
    return null;
}

interface WaitlistFormProps {
    /** Recorded with the sign-up so we know which form people used. */
    source: WaitlistSource;
    note?: string;
}

const label = 'mb-2 block text-sm font-semibold text-ink';

export function WaitlistForm({ source, note }: WaitlistFormProps) {
    const { status, email: joinedEmail, errorMessage, source: activeSource, join } = useWaitlist();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [validationError, setValidationError] = useState<ValidationError | null>(null);
    const nameId = useId();
    const emailId = useId();
    const messageId = useId();

    if (status === 'joined') {
        return (
            <div role="status" className="flex items-start gap-3 rounded-sheet bg-brand-ghost p-4 text-ink">
                <Icon name="check" className="mt-0.5 size-6 shrink-0" />
                <p className="leading-[1.6]">
                    <strong className="font-semibold">You’re on the waitlist.</strong>{' '}
                    We’ll email <span className="font-semibold break-all">{joinedEmail}</span> as soon as Orbit opens.
                </p>
            </div>
        );
    }

    const isActive = activeSource === source;
    const submitting = status === 'submitting' && isActive;
    const shownError = validationError?.message ?? (status === 'error' && isActive ? errorMessage : null);
    // A local check knows which field is wrong; a server error doesn't, so it marks neither.
    const isInvalid = (field: FieldName) => validationError?.field === field;

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        // Bots fill every field; people never see this one. Drop the request silently.
        if (new FormData(event.currentTarget).get('company')) return;

        const error = validate(name, email);
        setValidationError(error);
        if (error) return;

        void join({ name, email }, source);
    }

    function clearErrorFor(field: FieldName) {
        if (validationError?.field === field) setValidationError(null);
    }

    return (
        <form method="post" onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
            <div>
                <label htmlFor={nameId} className={label}>Your name</label>
                <input
                    id={nameId}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your full name"
                    maxLength={NAME_MAX_LENGTH}
                    value={name}
                    onChange={event => {
                        setName(event.target.value);
                        clearErrorFor('name');
                    }}
                    aria-invalid={isInvalid('name')}
                    aria-describedby={messageId}
                    className={fieldControl({ invalid: isInvalid('name') })}
                />
            </div>
            <div>
                <label htmlFor={emailId} className={label}>Your email</label>
                <input
                    id={emailId}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@yourbusiness.com"
                    value={email}
                    onChange={event => {
                        setEmail(event.target.value);
                        clearErrorFor('email');
                    }}
                    aria-invalid={isInvalid('email')}
                    aria-describedby={messageId}
                    className={fieldControl({ invalid: isInvalid('email') })}
                />
            </div>
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <Button type="submit" disabled={submitting} className="sm:col-span-2">
                {submitting ? 'Joining…' : 'Join the waitlist'}
            </Button>
            <p id={messageId} aria-live="polite" className={cn('text-sm leading-[1.6] sm:col-span-2', shownError ? 'font-medium text-error' : 'text-body')}>
                {shownError ?? note}
            </p>
        </form>
    );
}
