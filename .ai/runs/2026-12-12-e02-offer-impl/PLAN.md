# E02 — oferta, faza 2 (O1: strona główna)

Status: complete
Spec: [.ai/specs/implemented/2026-12-12-e02-offer.md](../../specs/implemented/2026-12-12-e02-offer.md)
Dziennik: [.ai/runs/2026-12-12-e02-offer-impl.md](../2026-12-12-e02-offer-impl.md)
Branch: feat/e02-offer-home (baza: ai-workflow-structure)

## Tasks

| Phase | Step | Title | Exec | Status | Commit |
| --- | --- | --- | --- | --- | --- |
| 2 | 2.1 | Utrwalić obecny h1, opis i kontakt strony głównej w pages.spec.ts | inline | done | bfde866 |
| 2 | 2.2 | Rozszerzyć HomeView o ofertę, liczby, opcjonalne karty E03, link E04 i kontakt | inline | done | 5b841c2 |
| 2 | 2.3 | Zarchiwizować deltę w capabilities/offer.md, zamknąć specyfikację | inline | done | 7aed83a |
| 2 | 2.3-review-fix | Poprawki z om-auto-review-pr: deduplikacja wymiarów, siatka dl bez wartości dowolnej, kontakt bez danych | inline | done | (ten commit) |

## Cel

Kupiec na stronie głównej widzi zakres obróbki w liczbach, usługi i bezpośredni kontakt. Do uruchomienia E04 strona nie pokazuje linku do wyceny (scenariusz O1).

## Zakres

- Pakiet `packages/app`: `HomeView`, strona `/`, komponenty oferty (karta z wybieranym poziomem nagłówka, kontakt), `home-figures.ts` z liczbami wyliczanymi z opublikowanych rekordów oferty.
- Karty realizacji E03 i link do wyceny E04 są opcjonalnymi propsami. Strona przekazuje je dopiero po integracji tych epików, a warianty sprawdzają testy jednostkowe na danych testowych.
- Testy E2E i jednostkowe oraz dokumentacja w `.ai/`.

## Poza zakresem (Non-goals)

- Model danych i strony realizacji E03 oraz formularz E04.
- Uzupełnianie telefonu i e-maila firmy. To placeholdery do potwierdzenia przez właściciela.

## Weryfikacja

- Krok 2.1: nowy test przechodzi na niezmienionej aplikacji.
- Krok 2.2: Vitest dla wariantów bez E03 i E04 oraz z nimi, E2E z axe na desktopie i 390×844, klawiatura, zrzuty ekranu.
- Bramka końcowa: `pnpm verify`, `check:design-tokens`, `test:storybook`.

## Ryzyka

- W danych firmy nie ma telefonu ani e-maila, więc E2E nie sprawdzi linków tel i mailto na prawdziwych danych. Pokrywa je test jednostkowy na danych testowych.
- Pliki referencyjne skilla `om-auto-create-pr-loop` nie są zainstalowane lokalnie. Przebieg wynika wprost z SKILL.md.
- Folder przebiegu uzupełnia, a nie zastępuje, dziennik wymagany przez AGENTS.md.
