# Capability: offer

Aktualne wymagania dotyczące oferty i strony głównej po zrealizowaniu [E02](../implemented/2026-12-12-e02-offer.md). Plik zbiera zarchiwizowane delty. Zmieniaj go razem z kodem i testem, który utrwala dane zachowanie.

Źródło: E02 (2026-12-12), PR #22 (faza 1) i PR #23 (faza 2).

## Requirement: Strona główna z kontaktem

System MUST pokazać dostępną ofertę i zachować bezpośredni kontakt.

### Scenario: O1

- WHEN kupiec otwiera stronę przed uruchomieniem E04
- THEN widzi usługi, zakres w liczbach z opublikowanych rekordów oraz kontakt (telefon i e-mail, gdy są w danych firmy), bez niedziałającego linku do wyceny.
- Bez liczb w rekordach sekcja liczb znika. Pusta galeria E03 jest pomijana, a pokazujemy najwyżej 6 kart. Link do wyceny pojawia się dopiero razem z trasą E04.

Frozen by: `packages/app/e2e/pages.spec.ts` („home keeps its headline…”), `packages/app/src/views/HomeView.test.tsx`

## Requirement: Szczegóły usługi

System MUST pokazać opublikowane możliwości pod jednym adresem usługi.

### Scenario: O2, O3

- WHEN użytkownik wybiera kartę usługi
- THEN widzi tylko dostępne parametry tej usługi (brak wartości nie jest zastępowany zerem) i może się skontaktować bez dodawania pliku.

### Scenario: O3 bez rysunku

- WHEN pracownik otwiera dorabianie części
- THEN widzi warunki oceny na podstawie wzoru i kontakt bez obowiązku wysłania CAD.

Frozen by: `packages/app/e2e/pages.spec.ts` („offer detail…”, „spare parts…”), `packages/content/src/offer/queries.test.ts`

## Requirement: Spójność publikacji

System MUST wyłączyć szkice z publicznych adresów.

### Scenario: O4

- WHEN redaktor ukrywa usługę (`draft: true`)
- THEN nie ma jej w katalogu, na stronie głównej ani w sitemap, a szczegóły zwracają 404. Wybór w E04 korzysta z tej samej listy `listOffers`.
- Build zatrzymuje się, gdy nie ma żadnej opublikowanej oferty, gdy wystąpi duplikat id, slug lub order, gdy rekord jest niezgodny z nazwą pliku albo językiem, gdy brakuje opisu MDX albo gdy opis, także w szkicu, zawiera niedozwoloną składnię.
- Zmiana slugu wymaga przekierowania. Dotychczasowy adres `/uslugi/toczenie-cnc/` przekierowuje kodem 308 na `/oferta/toczenie-cnc/`.

Frozen by: `packages/app/e2e/pages.spec.ts` („drafts and unknown offers…”, „sitemap…”, „former turning URL…”), `packages/content/src/offer/queries.test.ts`, `packages/app/src/lib/mdx/safe-mdx.test.ts`
