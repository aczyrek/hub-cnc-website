'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  const path = usePathname();
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-6">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={path === href ? 'page' : undefined}
              className="inline-block py-3 text-ink underline-offset-4 hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-brand aria-[current=page]:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
