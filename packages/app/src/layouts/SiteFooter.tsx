import type { Company } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { Container } from '@hub-cnc/ui';
import { CompanyContact } from '../domains/company/components/CompanyContact';

export interface SiteFooterProps {
  company: Company;
  locale: Locale;
}

export function SiteFooter({ company, locale }: SiteFooterProps) {
  return (
    <footer className="mt-14 bg-surface-subtle py-12">
      <Container>
        <CompanyContact company={company} locale={locale} />
        <p className="mt-8 text-sm text-text-muted">
          © {new Date().getFullYear()} {company.legalName ?? company.name}
        </p>
      </Container>
    </footer>
  );
}
