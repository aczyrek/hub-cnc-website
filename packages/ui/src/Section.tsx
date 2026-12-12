import type { ReactNode } from 'react';
import { Container } from './Container';
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="pt-8 sm:pt-18">
      <Container>
        <h2 id={id} className="text-heading-mobile font-semibold sm:text-heading">
          {title}
        </h2>
        <div className="mt-3 max-w-2xl leading-7 text-text-muted">{children}</div>
      </Container>
    </section>
  );
}
