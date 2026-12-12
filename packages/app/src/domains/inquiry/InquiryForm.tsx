'use client';
import { type InquiryField, type Locale, localizedPath, validateInquiry } from '@hub-cnc/core';
import { Button, ErrorSummary, FormField } from '@hub-cnc/ui';
import { type FormEvent, useRef, useState } from 'react';
import { t } from '../../i18n/t';
import { Drawing, useDrawing } from './Drawing';
import { submitInquiry } from './submit';

const panel = 'min-w-0 border border-border-default bg-surface-page p-5 sm:p-8 lg:p-12';
const title = 'text-title-mobile font-bold leading-mobile tracking-title md:text-heading';
const fieldError = 'font-semibold text-status-error';
const columns = 'grid gap-5 sm:grid-cols-2';
const fields = ['material', 'quantity', 'deadline', 'name', 'company', 'email', 'phone'] as const;
type Errors = Partial<Record<InquiryField, string>>;

export function InquiryForm({
  token,
  locale,
  limit,
  response,
}: {
  token: string;
  locale: Locale;
  limit: string;
  response: string;
}) {
  const { files, select } = useDrawing();
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState<{ reference: string; names: string } | null>(null);
  const summary = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLHeadingElement>(null);
  const errorList = Object.entries(errors)
    .filter(([, message]) => message)
    .map(([id, message]) => ({ id, message }));
  function invalid(keys: InquiryField[]) {
    const messages: Errors = {};
    if (errors.drawing) messages.drawing = errors.drawing;
    for (const key of keys) messages[key] = t(locale, `error.${key}`);
    setErrors(messages);
    requestAnimationFrame(() =>
      summary.current?.querySelector<HTMLElement>('[role=alert]')?.focus(),
    );
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    data.delete('drawing');
    for (const file of files) data.append('drawing', file);
    const result = validateInquiry(data);
    if (!result.ok || errors.drawing) {
      invalid(result.ok ? [] : result.fields);
      return;
    }
    setFailed(false);
    setPending(true);
    setErrors({});
    try {
      const reply = await submitInquiry(data);
      if (!reply.ok) {
        if (reply.fields.includes('website')) {
          setFailed(true);
          return;
        }
        invalid(reply.fields);
        return;
      }
      setSent({ reference: reply.reference, names: files.map((f) => f.name).join(', ') });
      select([]);
      requestAnimationFrame(() => success.current?.focus());
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }
  if (sent)
    return (
      <section className={`${panel} grid content-start gap-6 border-t-4 border-t-status-success`}>
        <p className="font-mono text-sm font-medium text-status-success uppercase">
          {t(locale, 'inquiry.sent')}
        </p>
        <h1 className={title} ref={success} tabIndex={-1}>
          {t(locale, sent.names ? 'inquiry.thanks' : 'inquiry.thanksText')}
        </h1>
        <strong>{t(locale, 'inquiry.demo')}</strong>
        <p className="text-lead">{t(locale, 'inquiry.reply').replace('{time}', response)}</p>
        <p className="break-all bg-surface-subtle p-4 font-mono text-sm">
          {t(locale, 'inquiry.reference')} · {sent.reference} {sent.names}
        </p>
        <a
          href={localizedPath('home', locale)}
          className="inline-flex min-h-touch items-center font-semibold text-action-primary underline"
        >
          {t(locale, 'home.back')}
        </a>
      </section>
    );
  function input(id: (typeof fields)[number]) {
    return (
      <FormField
        key={id}
        id={id}
        name={id}
        label={t(locale, `inquiry.${id}`)}
        required={['name', 'quantity', 'email'].includes(id)}
        {...(errors[id] ? { error: errors[id] } : {})}
        type={
          id === 'email' ? 'email' : id === 'phone' ? 'tel' : id === 'deadline' ? 'date' : 'text'
        }
        inputMode={id === 'quantity' ? 'numeric' : undefined}
        autoComplete={
          id === 'company'
            ? 'organization'
            : id === 'phone'
              ? 'tel'
              : id === 'name' || id === 'email'
                ? id
                : 'off'
        }
      />
    );
  }
  return (
    <form className={panel} onSubmit={submit} method="post" noValidate>
      <fieldset disabled={pending} className="grid min-w-0 gap-6">
        <div>
          <h1 className={title}>{t(locale, 'inquiry.title')}</h1>
          <p className="mt-2 text-label text-text-muted">{t(locale, 'inquiry.required')}</p>
          <p className="mt-3 border-l-2 border-action-primary pl-3 text-sm">
            {t(locale, 'inquiry.preview')}
          </p>
        </div>
        <input type="hidden" name="csrf_token" value={token} readOnly />
        <input type="hidden" name="website" value="" readOnly />
        {errorList.length > 0 && (
          <div ref={summary}>
            <ErrorSummary
              title={t(locale, errorList.length === 2 ? 'inquiry.two' : 'inquiry.error')}
              errors={errorList}
            />
          </div>
        )}
        <div>
          <Drawing
            locale={locale}
            limit={limit}
            error={errors.drawing}
            onError={(message) => setErrors((current) => ({ ...current, drawing: message }))}
          />
          <p className="mt-2 text-sm text-text-muted">{t(locale, 'inquiry.noFile')}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">{fields.slice(0, 3).map(input)}</div>
        <div className="grid gap-2">
          <label className="text-label font-semibold" htmlFor="message">
            {t(locale, 'inquiry.message')}
          </label>
          {errors.message && (
            <p id="message-error" className={fieldError}>
              {errors.message}
            </p>
          )}
          <textarea
            name="message"
            id="message"
            rows={4}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`w-full p-3 ${errors.message ? 'border-2 border-status-error' : 'border border-border-input'}`}
          />
        </div>
        <div className={columns}>{fields.slice(3).map(input)}</div>
        <div>
          {errors.consent && (
            <p id="consent-error" className={fieldError}>
              {errors.consent}
            </p>
          )}
          <label className="flex min-h-touch items-center gap-3 text-label" htmlFor="consent">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              className="size-6 shrink-0 accent-action-primary"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'consent-error' : undefined}
            />
            {t(locale, 'inquiry.consent')} *
          </label>
          <a
            className="inline-flex min-h-touch items-center text-label text-action-primary underline"
            href={localizedPath('privacy', locale)}
            target="_blank"
            rel="noreferrer"
          >
            {t(locale, 'privacy.link')}
          </a>
        </div>
        {failed && (
          <p role="alert" className={fieldError}>
            {t(locale, 'inquiry.failed')}
          </p>
        )}
        <Button type="submit" size="large" disabled={pending}>
          {t(locale, pending ? 'inquiry.pending' : 'inquiry.send')}
        </Button>
      </fieldset>
    </form>
  );
}
