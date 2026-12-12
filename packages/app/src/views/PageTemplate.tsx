import { PageIntro } from '@hub-cnc/ui';
import type { ReactNode } from 'react';

/** Shared page frame inside the root `main`: one PageIntro with the only h1, then sections. */
export function PageTemplate({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageIntro title={title} lead={lead} />
      {children}
    </>
  );
}
