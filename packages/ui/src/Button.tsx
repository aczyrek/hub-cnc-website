import type { ComponentPropsWithoutRef } from 'react';

type Variant = 'primary' | 'secondary';
export function buttonClasses(variant: Variant = 'primary', size: 'default' | 'large' = 'default') {
  const color =
    variant === 'primary'
      ? 'bg-action-primary text-surface-page'
      : 'border-(length:--button-border) border-border-strong bg-surface-page text-text-primary';
  return `inline-flex min-w-touch ${size === 'large' ? 'min-h-12' : 'min-h-touch'} items-center justify-center px-5 py-2 text-label font-semibold hover:underline disabled:cursor-not-allowed disabled:bg-surface-placeholder disabled:text-text-muted disabled:no-underline ${color}`;
}
export function Button({
  variant,
  size,
  type = 'button',
  ...props
}: Omit<ComponentPropsWithoutRef<'button'>, 'className'> & {
  variant?: Variant;
  size?: 'default' | 'large';
}) {
  return <button type={type} className={buttonClasses(variant, size)} {...props} />;
}
