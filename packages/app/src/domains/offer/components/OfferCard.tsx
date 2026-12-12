import type { Offer } from '@hub-cnc/content';
import Link from 'next/link';

export function OfferCard({ offer, href }: { offer: Offer; href: string }) {
  return (
    <article className="relative flex h-full flex-col rounded-lg border border-surface-alt bg-surface p-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus hover:border-brand">
      <h2 className="text-xl font-semibold">
        <Link
          href={href}
          className="text-brand underline underline-offset-4 after:absolute after:inset-0 focus:outline-none"
        >
          {offer.title}
        </Link>
      </h2>
      <p className="mt-3 text-muted">{offer.lead}</p>
    </article>
  );
}
