import { getCompany, getTurningService } from '@hub-cnc/content';
import { buildMetadata, DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { env } from '../../../env';
import { ServiceView } from '../../../views/ServiceView';

export function generateMetadata() {
  return buildMetadata({
    seo: getTurningService(locale).seo,
    siteUrl: env.SITE_URL,
    path: localizedPath('turning', locale),
    siteName: getCompany(locale).name,
    locale: 'pl_PL',
  });
}
export default function TurningPage() {
  return <ServiceView service={getTurningService(locale)} />;
}
