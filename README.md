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

### Instalator (zalecane)

```sh
npm run setup          # albo: pnpm run setup
pnpm dev               # http://localhost:3000; jeśli pnpm nie jest w PATH, najpierw `corepack enable`
```

`npm run setup` (`scripts/setup.mjs`) wykonuje po kolei:

1. sprawdza wersję Node z `.nvmrc`,
2. instaluje zależności (`corepack pnpm install --frozen-lockfile`),
3. tworzy `packages/app/.env` z `packages/app/.env.example`,
4. buduje projekt (`pnpm build`).

Polecenie jest idempotentne i przy ponownym uruchomieniu pomija wykonane kroki:

- instalację, gdy od ostatniej instalacji nie zmienił się lockfile ani żaden `package.json`,
- tworzenie `.env`, gdy plik już istnieje (nigdy go nie nadpisuje, a jedynie wypisuje nazwy kluczy z `.env.example`, których w nim brakuje),
- build, gdy `packages/app/.next` jest nowszy niż źródła.

`npm run setup -- --force` wymusza instalację i build. Nie wpisuj `pnpm setup` bez `run`: to wbudowane polecenie pnpm, które konfiguruje jego globalny katalog, a nie ten instalator. Sam instalator nie wymaga pnpm w `PATH`, bo wywołuje go przez `corepack`. Pozostałe polecenia, np. `pnpm dev`, wymagają go, bo skrypty w `package.json` same wołają `pnpm`; dlatego raz uruchom `corepack enable`.

### Ręcznie

```sh
corepack enable        # jednorazowo; bez tego używaj `corepack pnpm …`
pnpm install
cp packages/app/.env.example packages/app/.env
pnpm build             # potrzebne do `pnpm start` i `pnpm test:e2e`
pnpm dev               # http://localhost:3000
```

### Polecenia

| Polecenie | Co robi |
|---|---|
| `npm run setup` | instalator: Node, zależności, `.env`, build; pomija wykonane kroki (`-- --force` wymusza) |
| `pnpm check` | Biome (lint, format, granice pakietów) i `tsc` we wszystkich pakietach; osobno `pnpm lint` i `pnpm typecheck` |
| `pnpm test` | testy jednostkowe (Vitest) |
| `pnpm test:coverage` | testy jednostkowe z pokryciem; wymagane jest 100% |
| `pnpm build` | build produkcyjny |
| `pnpm check:prerender` | po buildzie sprawdza, że wszystkie strony są statycznym HTML |
| `pnpm test:e2e` | testy E2E i dostępności (Playwright + axe) na buildzie; pierwszy raz: `pnpm --filter @hub-cnc/app exec playwright install chromium` |
| `pnpm verify` | wszystkie powyższe po kolei |

Zmienne środowiskowe opisuje `packages/app/.env.example`.

## Praca z agentami AI

Zasady dla agentów są w [AGENTS.md](AGENTS.md), a specyfikacje, dzienniki zadań i wnioski w katalogu `.ai/`.
