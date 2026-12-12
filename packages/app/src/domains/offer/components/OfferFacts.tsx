import type { OfferFact } from '../offer-format';

/** Definition list of offer parameters; renders nothing when there are no confirmed values. */
export function OfferFacts({ facts }: { facts: OfferFact[] }) {
  if (facts.length === 0) return null;
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[max-content_1fr]">
      {facts.map(({ term, value, note }) => (
        <div key={term} className="contents">
          <dt className="font-semibold text-ink">{term}</dt>
          <dd>
            {value}
            {note && <span className="block text-sm">{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
