'use client';
import { useId, useState } from 'react';
import { buttonClasses } from './Button';
import { Container } from './Container';

export type NavLink = { href: string; label: string; current?: boolean };
export function Header({
  brand,
  links,
  cta,
  menuLabel,
  location,
}: {
  brand: NavLink;
  links: NavLink[];
  cta: NavLink;
  menuLabel: string;
  location?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <header className="border-b border-border-default bg-surface-page">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
        <a
          href={brand.href}
          className="inline-flex min-h-touch items-center gap-3 text-xl font-bold"
        >
          {brand.label}
          <span className="hidden font-mono text-xs font-normal text-text-muted lg:inline">
            {location}
          </span>
        </a>
        {links.length === 0 ? (
          <a
            href={cta.href}
            className="inline-flex min-h-touch items-center text-label font-medium underline"
          >
            ← {cta.label}
          </a>
        ) : (
          <>
            <button
              type="button"
              className="size-touch border border-border-strong text-xl md:hidden"
              aria-label={menuLabel}
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen(!open)}
            >
              {open ? '×' : '☰'}
            </button>
            <nav
              id={id}
              aria-label={menuLabel}
              className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-6`}
            >
              {links.map(({ href, label, current }) => (
                <a
                  key={href}
                  aria-current={current ? 'page' : undefined}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-touch min-w-touch items-center font-medium hover:underline aria-[current=page]:underline"
                >
                  {label}
                </a>
              ))}
              <a href={cta.href} className={buttonClasses()}>
                {cta.label}
              </a>
            </nav>
          </>
        )}
      </Container>
    </header>
  );
}
