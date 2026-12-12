# hub-cnc-website

Strona informacyjna firmy **HUB-CNC**, która zajmuje się obróbką CNC: frezowaniem, toczeniem i produkcją części na zamówienie.

## Cel strony

Strona ma przedstawiać ofertę firmy i jej park maszynowy, tak aby klient szybko sprawdził, jakie części i w jakim zakresie da się wykonać. Ma też budować zaufanie do firmy przez pokazanie zrealizowanych projektów i posiadanych certyfikatów. Najważniejszą funkcją biznesową jest zbieranie zapytań ofertowych przez formularz kontaktowy, dzięki któremu klient może opisać zlecenie i dołączyć potrzebne informacje. Strona ma w efekcie zamieniać odwiedzających w realne zapytania o wycenę.

## Status: w budowie

Zrealizowana jest faza 1 z [planu](.ai/specs/2026-12-12-nextjs-monorepo.md#fazy): szkielet monorepo, layout, strona główna i strona 404. Kolejne fazy to domeny treści (oferta, park maszynowy, realizacje, certyfikaty), formularz zapytania ofertowego, SEO i wdrożenie.

Dane firmy w `packages/content/data/company/pl.json` (adres, e-mail, telefon) są tymczasowe i trzeba je zastąpić prawdziwymi.

## Architektura

Monorepo [pnpm](https://pnpm.io) z czterema pakietami w `packages/`:

```
packages/
├── app/       @hub-cnc/app      Next.js (App Router): trasy, layouty, widoki, komponenty domen, Server Actions
├── core/      @hub-cnc/core     czysty TypeScript: i18n i mapa tras, SEO helpers, schematy walidacji
├── content/   @hub-cnc/content  schematy treści (Zod), zapytania i dane w data/<concept>/
└── ui/        @hub-cnc/ui       generyczne komponenty React bez wiedzy domenowej
```

Zależności płyną w jedną stronę:

```
app ──▶ ui ──▶ react
 │
 ├───▶ content ──▶ core ──▶ zod
 └───▶ core
```

- **core** nie zależy od Reacta, Next.js ani Node, więc działa w przeglądarce, na serwerze i w testach. Tu są `ROUTES` i `localizedPath()` (jedyny sposób budowania linków), `buildMetadata()` i `seoSchema`, a w kolejnych fazach schemat formularza wspólny dla klienta i serwera.
- **content** trzyma treści w repozytorium (JSON, a od fazy 2 także MDX) i waliduje je schematami Zod. Błędna treść przerywa `next build`. Pakiet działa tylko na serwerze.
- **ui** zawiera komponenty bez wiedzy o domenie (`SkipLink`, `Container`). Komponent, który zna pojęcia firmy, np. maszynę, leży w `packages/app/src/domains/<concept>/components/`.
- **app** składa całość. Strony są cienkie: pobierają dane z `content` i renderują widok. Wszystkie strony treści są statyczne (SSG). Na żądanie będzie renderowana tylko obsługa formularza (Server Action).

Granice między pakietami pilnuje Biome (`noRestrictedImports`) i lista zależności w `package.json`. Pakiety wewnętrzne nie mają kroku budowania: Next.js kompiluje ich źródła przez `transpilePackages`.

### Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript 6 (strict), Tailwind CSS 4, Zod 4, Biome, Vitest, Playwright z axe-core, GitHub Actions. Uzasadnienia i wersje są w [specyfikacji monorepo](.ai/specs/2026-12-12-nextjs-monorepo.md), a domeny, konwencje, dostępność, SEO i bezpieczeństwo w [standardach inżynieryjnych](.ai/specs/2026-12-12-engineering-standards.md).

## Uruchomienie

Wymagany jest Node 24 (`.nvmrc`). Wersję pnpm dostarcza `corepack` na podstawie pola `packageManager` w `package.json`.

```sh
corepack enable        # jednorazowo; bez tego używaj `corepack pnpm …`
pnpm install
pnpm dev               # http://localhost:3000
```

| Polecenie | Co robi |
|---|---|
| `pnpm check` | Biome (lint, format, granice pakietów) i `tsc` we wszystkich pakietach |
| `pnpm test` | testy jednostkowe (Vitest) |
| `pnpm build` | build produkcyjny |
| `pnpm test:e2e` | testy E2E i dostępności (Playwright + axe) na buildzie; pierwszy raz: `pnpm --filter @hub-cnc/app exec playwright install chromium` |
| `pnpm verify` | wszystkie powyższe po kolei |

Zmienne środowiskowe opisuje `packages/app/.env.example`.

## Wydania

Zmiany do wydania opisujesz w sekcji `[Unreleased]` pliku [CHANGELOG.md](CHANGELOG.md) w tym samym PR, który je wprowadza. Wydanie uruchamiasz ręcznie: **Actions → Release → Run workflow**. Wybierasz gałąź i nową wersję: `patch`, `minor`, `major` albo `custom` z własnym numerem, np. `1.4.0` lub `2.0.0-rc.1`.

Workflow ([release.yml](.github/workflows/release.yml), logika w `scripts/release.mjs`):

1. podbija pole `version` w `package.json` w katalogu głównym i we wszystkich `packages/*`,
2. przenosi wpis `[Unreleased]` z `CHANGELOG.md` pod `## [X.Y.Z] - data`,
3. uruchamia `pnpm check` i `pnpm test`,
4. tworzy commit `chore(release): vX.Y.Z` i tag `vX.Y.Z`, a potem wypycha je razem do wybranej gałęzi,
5. publikuje GitHub Release `vX.Y.Z` z wpisem z changeloga jako opisem. Wersje z sufiksem, np. `-rc.1`, są oznaczane jako prerelease.

Wydanie się nie uda, jeśli sekcja `[Unreleased]` jest pusta, numer nie jest poprawnym semver albo nie jest większy od obecnej wersji, numer wpisano przy wyborze innym niż `custom`, a także wtedy, gdy tag `vX.Y.Z` już istnieje. Istniejących tagów workflow nigdy nie nadpisuje. Wersję wydaną wcześniej przywrócisz poleceniem `git checkout vX.Y.Z` albo pobierzesz z jej strony w zakładce Releases.

Jeśli tag został wypchnięty, a krok publikacji Release się nie udał, ponowne uruchomienie odrzuci istniejący tag. Release utworzysz wtedy ręcznie: `gh release create vX.Y.Z --verify-tag --title vX.Y.Z --notes-file <wpis z CHANGELOG.md>`.

## Praca z agentami AI

Zasady dla agentów są w [AGENTS.md](AGENTS.md), a specyfikacje, dzienniki zadań i wnioski w katalogu `.ai/`.

## System wizualny

Z katalogu głównego uruchom `corepack pnpm storybook` (port 6006). Zakładka Docs pokazuje użycie i ograniczenia komponentów. Aplikacja ładuje IBM Plex przez next/font, a Storybook używa lokalnych plików Fontsource. Kolory, typografia i odstępy pochodzą z `packages/ui/src/tokens.css`.

- `corepack pnpm check:design-tokens` sprawdza klasy Tailwind i wartości w kodzie app i ui. Klucze liczbowe `--spacing-*` określają dozwolone kroki co 4 px.
- `corepack pnpm test:storybook` uruchamia interakcje i axe w Chromium na desktopie i telefonie. Wymaga Chromium z Playwrighta.
- `corepack pnpm build:storybook` buduje katalog statyczny w `packages/ui/storybook-static`.
