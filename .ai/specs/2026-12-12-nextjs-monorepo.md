# Monorepo Next.js: architektura i plan faz

Status: in-progress
Utworzono: 2026-12-12
Dziennik: .ai/runs/2026-12-12-nextjs-monorepo.md

## Kontekst i problem

Użytkownik zdecydował (2026-12-12), że strona HUB-CNC powstaje na **Next.js (App Router), React, TypeScript i Tailwind CSS** jako monorepo z pakietami `app`, `core`, `content` i `ui`. Szkic [standardów inżynieryjnych](2026-12-12-engineering-standards.md) zakładał Astro i odrzucał Next.js. Ta specyfikacja **zastępuje sekcje 1, 2, 3.3, 5 (konfigurację), 6, 8.1, 8.3, 8.8, 12.3–12.4, 13 i 15** tamtego dokumentu. Pozostałe ustalenia (koncepty domenowe, schematy, konwencje nazw, formularz, a11y, SEO, bezpieczeństwo, RODO, „Kiedy porzucić prostotę”) obowiązują dalej w wersji przełożonej na Next.js poniżej.

Nazwa firmy w zadaniu to placeholder `{{FIRMA}}`. Na podstawie `README.md` używamy **HUB-CNC**. Nazwa jest wyłącznie w treści (`company/pl.json`), więc zmiana to edycja jednego pliku.

## Cele

- Monorepo pnpm z czterema pakietami o jasnych granicach.
- Statyczne renderowanie wszystkich stron treści (Server Components, SSG), jeden formularz na Server Action.
- Te same cele jakości co w standardach: Lighthouse ≥ 95/100/100/100, WCAG 2.2 AA.

## Poza zakresem

- Wszystko, co jest poza zakresem standardów (CMS, baza, konta, blog, treści EN).

## Projekt rozwiązania

### Stack (wersje z `npm view`, 2026-12-12)

| Obszar | Wybór | Wersja |
|---|---|---|
| Framework | `next` (App Router, Turbopack) | 16.5.1 |
| UI | `react`, `react-dom` | 19.3.1 |
| Język | `typescript`, `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` | 6.0.3 (TS 7 nie ma klasycznego JS API, z którego korzysta `next build`) |
| Style | `tailwindcss` + `@tailwindcss/postcss` | 4.3.5 |
| Walidacja | `zod` | 4.6.7 |
| Lint i format | `@biomejs/biome` | 2.6.10 |
| Testy | `vitest` (unit), `@playwright/test` + `@axe-core/playwright` (E2E, a11y) | 5.1.2 / 1.65.2 / 4.14.1 (1.66.0 jest młodszy niż `minimumReleaseAge`) |
| Pakiety | pnpm (przez `corepack`), Node 24 LTS | 12.29.0 |

### Pakiety

```
packages/
├── core/      @hub-cnc/core     czysty TS: i18n (locales, routes, localizedPath), SEO helpers, walidacja (schemat inquiry), wspólne typy
├── content/   @hub-cnc/content  schematy treści (Zod) i loadery JSON/MDX; treści w packages/content/data/<concept>/
├── ui/        @hub-cnc/ui       generyczne komponenty React bez wiedzy domenowej (SkipLink, Container, Button, FormField)
└── app/       @hub-cnc/app      aplikacja Next.js: trasy, layouty, komponenty i widoki domen, Server Actions, src/lib/api
```

Pakiety wewnętrzne nie mają kroku budowania. Eksportują źródła TS (`"exports": { ".": "./src/index.ts" }`), a `app` kompiluje je przez `transpilePackages`.

### Reguły zależności

```
app ──▶ ui, content, core
content ──▶ core
ui ──▶ (tylko react)
core ──▶ (tylko zod)
```

1. `core` nie importuje `react`, `next` ani `node:*`. Działa w przeglądarce, na serwerze i w testach.
2. `content` czyta pliki (`node:fs`) i jest **wyłącznie serwerowy** (`import 'server-only'` w loaderach). Komponenty klienckie nie importują `@hub-cnc/content`.
3. `ui` nie zna domen ani treści. Komponent, który wie, czym jest maszyna, należy do `app/src/domains/<concept>/components/`.
4. Strony w `app/src/app/**` nie wołają loaderów bezpośrednio. Dane pobierają przez `@hub-cnc/content` (zapytania), a renderują widoki z `app/src/domains/<concept>/views/`.
5. Tylko `app/src/lib/api/` wywołuje Server Actions i `fetch` z komponentów klienckich.
6. Granice pilnują: zależności w `package.json` (pnpm nie pozwala importować niezadeklarowanych pakietów) i Biome `noRestrictedImports` w `overrides`.

### Mapowanie standardów z Astro na Next.js

| Standard (Astro) | Next.js |
|---|---|
| content collections + `src/content.config.ts` | `packages/content`: `schema.ts` + `queries.ts` per koncept, loader JSON/MDX z walidacją Zod; błędna treść przerywa `next build` |
| `src/domains/<concept>/` | schemat i zapytania w `packages/content/src/<concept>/`, komponenty i widoki w `packages/app/src/domains/<concept>/`, schemat `inquiry` w `packages/core/src/inquiry/` |
| Astro Actions (`accept: 'form'`) | Server Action + `useActionState`; `<form action={action}>` działa bez JS |
| `src/lib/api/` | `packages/app/src/lib/api/` (zwraca `ApiResult<T>`, timeout, mapowanie błędów) |
| `astro:env` | `packages/app/src/env.ts`: schemat Zod, `import 'server-only'`, jedyne miejsce czytania `process.env` |
| i18n routing | jedna mapa `routes` + `localizedPath()` w `core`; PL bez prefiksu w `app/`, EN w `app/en/` dopiero z treściami (wtedy grupy tras z osobnymi root layoutami) |
| `trailingSlash: 'always'` | `trailingSlash: true` w `next.config.ts` |
| `astro:assets` | `next/image` (AVIF/WebP), obraz LCP z `priority` |
| `security.csp` (hashe) | faza 4: CSP z nonce w `proxy.ts` albo `experimental.sri`; decyzja z pomiarem wpływu na SSG |
| CSRF `checkOrigin` | Server Actions porównują `Origin` z `Host` (wbudowane), `serverActions.allowedOrigins` tylko gdy trzeba |
| Budżet JS 0 KB na stronach treści | Next zawsze ładuje runtime Reacta. Zasada: Server Components domyślnie, `'use client'` tylko w liściach; kontrolujemy budżet przez Lighthouse (Performance ≥ 95) |

### Skrypty (root `package.json`)

| Skrypt | Polecenie |
|---|---|
| `dev` / `build` / `start` | `next dev` / `next build` / `next start` w `@hub-cnc/app` |
| `lint` / `typecheck` | `biome ci .` / `pnpm -r typecheck` |
| `check` | `pnpm lint && pnpm typecheck` |
| `test` | `vitest run` (projekty: core, content, ui, app) |
| `test:coverage` | `vitest run --coverage`; próg 100% linii, gałęzi, funkcji i instrukcji w `packages/*/src` |
| `check:prerender` | po `build` sprawdza w `.next/prerender-manifest.json`, że każda strona z `src/app` jest statycznym HTML |
| `test:e2e` | `playwright test` na buildzie produkcyjnym |
| `verify` | `pnpm check && pnpm test:coverage && pnpm build && pnpm check:prerender && pnpm test:e2e` |

### CI (GitHub Actions)

Dodane 2026-12-12 (dziennik [ci-checks](../runs/2026-12-12-ci-checks.md)). `.github/workflows/ci.yml` uruchamia dla każdego PR-a i pusha do `main` niezależne joby, każdy jako osobny status check: `Lint`, `Typecheck & build` (z `check:prerender`), `Unit tests` (z progiem pokrycia 100%), `E2E tests` (własny build + Playwright) i `Audit`. Wszystkie pięć to checki wymagane w ochronie gałęzi `main`. Nowszy push do PR-a anuluje bieżący przebieg (`concurrency`). Zasady pokrycia i merge'a są w `AGENTS.md` (punkt 6).

## Fazy

1. **Scaffold monorepo** — workspace pnpm, cztery pakiety, TS, Tailwind 4 z tokenami, Biome z granicami, Vitest, Playwright + axe, CI (GitHub Actions). `core`: i18n (`LOCALES`, `ROUTES`, `localizedPath`) i `buildMetadata`. `content`: koncept `company` (schemat, loader JSON, `getCompany`). `ui`: `SkipLink`, `Container`. `app`: root layout (header, nav, footer z danymi `company`), strona główna, 404, nagłówki bezpieczeństwa, `poweredByHeader: false`, test kompletności `ROUTES`. **Zrealizowana 2026-12-12.**
2. **Domeny treści** — `offer`, `machine-park`, `certificate`, `case-study`: schematy, loader MDX, przykładowe treści, widoki, trasy; trasy `about`, `contact` (bez formularza), `privacy`; każda nowa trasa w `ROUTES` i w skanie axe.
3. **Formularz `inquiry`** — schemat w `core`, Server Action, port `Mailer` + adapter Resend + fake, `src/lib/api`, progressive enhancement, klauzula RODO, testy unit i E2E (z JS i bez JS).
4. **SEO, bezpieczeństwo, wydajność** — JSON-LD (`schema-dts`), `sitemap.ts`, `robots.ts`, OG, CSP, Lighthouse CI z progami.
5. **Wdrożenie** — hosting, domena, DPA, weryfikacja nagłówków na produkcji. Wtedy ta specyfikacja i standardy dostają `Status: implemented`.

## Kryteria akceptacji (faza 1)

- [x] `pnpm install --frozen-lockfile` działa, wersje są przypięte w `pnpm-lock.yaml`.
- [x] `pnpm check`, `pnpm test`, `pnpm build`, `pnpm test:e2e` przechodzą.
- [x] Biome zgłasza błąd przy imporcie `react`/`next` w `core` oraz `@hub-cnc/content` w `ui`.
- [x] Strona główna i 404 są statyczne, mają jeden `<h1>`, skip link, landmarki i przechodzą skan axe (desktop i 390×844).
- [x] Linki w nawigacji powstają przez `localizedPath`.

## Otwarte pytania

- Pytania 1–6 ze [standardów](2026-12-12-engineering-standards.md#otwarte-pytania) (hosting, e-mail, załączniki, adresy, analityka, EAA) są nadal otwarte. Next.js zmienia rekomendację hostingu: najprostszy jest **Vercel**, a Cloudflare wymaga adaptera OpenNext.
- Sposób CSP (nonce kontra SRI) — decyzja w fazie 4.
- Renderowanie MDX (`@next/mdx` kontra kompilacja w loaderze `content`) — decyzja w fazie 2.
