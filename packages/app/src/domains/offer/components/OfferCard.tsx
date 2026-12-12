import type { Offer } from '@hub-cnc/content';
import Link from 'next/link';

export function OfferCard({
  offer,
  href,
  headingLevel = 2,
}: {
  offer: Offer;
  href: string;
  /** 2 on the catalog page, 3 inside a home page section. */
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="relative flex h-full flex-col border border-border-default bg-surface-page p-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-action-primary hover:border-action-primary">
      <Heading className="text-xl font-semibold">
        <Link
          href={href}
          className="text-action-primary underline underline-offset-4 after:absolute after:inset-0 focus:outline-none"
        >
          {offer.title}
        </Link>
      </Heading>
      <p className="mt-3 text-text-muted">{offer.lead}</p>
    </article>
  );
}
