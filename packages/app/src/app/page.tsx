import { getCompany } from '@hub-cnc/content';
import { DEFAULT_LOCALE } from '@hub-cnc/core';
import { HomeView } from '../views/HomeView';

export default function HomePage() {
  return <HomeView company={getCompany(DEFAULT_LOCALE)} locale={DEFAULT_LOCALE} />;
}
