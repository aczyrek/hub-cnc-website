import { getCompany, getSite, listOffers } from '@hub-cnc/content';
import { buildMetadata, DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { localBusiness } from '../domains/company/local-business';
import { env } from '../env';
import { HomeView } from '../views/HomeView';

const path = localizedPath('home', locale);
export function generateMetadata() {
  const company = getCompany(locale);
  return buildMetadata({
    seo: company.seo,
    siteUrl: env.SITE_URL,
    path,
    siteName: company.name,
    locale: 'pl_PL',
  });
}
export default function HomePage() {
  const company = getCompany(locale);
  return (
    <>
      <script type="application/ld+json">
        {localBusiness(company, new URL(path, env.SITE_URL).href)}
      </script>
      <HomeView
        site={getSite(locale)}
        company={company}
        offers={listOffers(locale)}
        locale={locale}
      />
    </>
  );
}
