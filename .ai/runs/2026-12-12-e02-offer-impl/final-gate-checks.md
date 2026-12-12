# Bramka końcowa — E02 faza 2

Data: 2026-12-12T16:47Z, gałąź feat/e02-offer-home

| Polecenie | Wynik |
| --- | --- |
| `pnpm verify` | zielony: Biome (90 plików), tsc, 4 testy skryptów i 50 Vitest, build, 44 E2E Playwright z axe (desktop i 390×844) |
| `pnpm run --if-present check:design-tokens` | zielony |
| `pnpm run --if-present test:storybook` | zielony: 2 testy |
| `pnpm audit --prod --audit-level high` | brak podatności |

Integracja: pełny zestaw E2E w `packages/app/e2e/pages.spec.ts` obejmuje scenariusze O1–O4. O1 to strona główna, O2 i O3 szczegóły usług, a O4 szkic z odpowiedzią 404 i wykluczeniem z sitemap.
UI: zrzuty strony głównej z 1440 i 390 px w Assets cezara (`shots-phase2/`). Kolejność tabulacji: skip link, logo, nawigacja, karty usług, link do oferty.
Ograniczenia: tel i mailto sprawdzono tylko w teście jednostkowym, bo dane firmy nie mają telefonu ani e-maila.
