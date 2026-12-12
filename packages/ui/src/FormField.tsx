import type { ComponentPropsWithoutRef } from 'react';
export function FormField({
  id,
  label,
  error,
  ...input
}: Omit<ComponentPropsWithoutRef<'input'>, 'className'> & {
  id: string;
  label: string;
  error?: string;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-label font-semibold">
        {label}
        {input.required ? ' *' : ''}
      </label>
      {error && (
        <p id={`${id}-error`} className="font-semibold text-status-error">
          {error}
        </p>
      )}
      <input
        {...input}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : input['aria-describedby']}
        className={`min-h-12 w-full min-w-0 bg-surface-page px-4 py-3 ${error ? 'border-2 border-status-error' : 'border border-border-input'}`}
      />
    </div>
  );
}
