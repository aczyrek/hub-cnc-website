import { getCompany, getPage, getSite, loadOffers } from '@hub-cnc/content';
import { buildMetadata, DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { notFound } from 'next/navigation';
import { catalog } from '../../../domains/offer/catalog';
import { offerJsonLd } from '../../../domains/offer/offer-json-ld';
import { OfferDetailView } from '../../../domains/offer/views/OfferDetailView';
import { env } from '../../../env';
import { t } from '../../../i18n/t';
import { parseSafeMdx } from '../../../lib/mdx/safe-mdx';

interface OfferDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Public builds exclude drafts.
export const dynamicParams = false;

const mdxFile = (slug: string) => `offer/${locale}/${slug}.mdx`;

export function generateStaticParams() {
  // Drafts are validated too, so a broken draft fails the build before it is published.
  for (const { slug, body } of loadOffers(locale))
    parseSafeMdx(body, { file: mdxFile(slug), locale });
  return catalog(locale).map(({ slug }) => ({ slug }));
}

async function loadOffer({ params }: OfferDetailPageProps) {
  const { slug } = await params;
  const offer = catalog(locale).find((item) => item.slug === slug);
  if (!offer) notFound();
  return offer;
}

export async function generateMetadata(props: OfferDetailPageProps) {
  const offer = await loadOffer(props);
  return buildMetadata({
    seo: offer.seo,
    siteUrl: env.SITE_URL,
    path: localizedPath('offerDetail', locale, { slug: offer.slug }),
    siteName: getCompany(locale).name,
    locale: 'pl_PL',
  });
}

export default async function OfferDetailPage(props: OfferDetailPageProps) {
  const offer = await loadOffer(props);
  const url = (path: string) => new URL(path, env.SITE_URL).href;
  return (
    <>
      <script type="application/ld+json">
        {offerJsonLd({
          offer,
          urls: {
            home: url(localizedPath('home', locale)),
            catalog: url(localizedPath('offer', locale)),
            offer: url(localizedPath('offerDetail', locale, { slug: offer.slug })),
          },
          names: { home: t(locale, 'nav.home'), catalog: getPage('offer', locale).title },
        })}
      </script>
      <OfferDetailView
        site={getSite(locale)}
        offer={offer}
        body={parseSafeMdx(offer.body, { file: mdxFile(offer.slug), locale })}
        company={getCompany(locale)}
        locale={locale}
      />
    </>
  );
}
