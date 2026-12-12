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
    <footer className="mt-16 bg-surface-alt py-10">
      <Container>
        <CompanyContact company={company} locale={locale} />
        <p className="mt-8 text-sm text-muted">
          © {new Date().getFullYear()} {company.legalName ?? company.name}
        </p>
      </Container>
    </footer>
  );
}
