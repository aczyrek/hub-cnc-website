import type { ReactNode } from 'react';
import { Container } from './Container';
import type { NavLink } from './Header';
export function Footer({ children, links }: { children: ReactNode; links: NavLink[] }) {
  return (
    <footer className="border-t border-border-default bg-surface-page pt-6 pb-20 md:pb-6 text-label text-text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-4">
        <div>{children}</div>
        <ul className="flex flex-wrap gap-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a className="inline-flex min-h-touch min-w-touch items-center underline" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
