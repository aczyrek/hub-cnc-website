# Wnioski (lessons learned)

Indeks ustaleń, wniosków i usprawnień zapisywanych przez agentów AI i ludzi. Czytaj go przed rozpoczęciem każdego zadania. Zasady opisuje [AGENTS.md](../AGENTS.md#4-wnioski-ailessonsmd-ailessons).

Format wpisu: `- YYYY-MM-DD — <wniosek w jednym zdaniu> ([szczegóły](lessons/YYYY-MM-DD-slug.md))`

## Proces i narzędzia

- 2026-12-12 — Gdy WebSearch lub WebFetch są zablokowane (tryb headless cezar), wersje pakietów sprawdzaj przez `npm view <pakiet> version`, a API biblioteki w plikach `.d.ts` pobranych przez `npm pack` do katalogu tymczasowego.

- 2026-12-12 — Biome 2.6 formatuje też Markdown, więc `biome.json` musi wykluczać `**/*.md` i `.ai`; inaczej `biome check --write` przepisuje specyfikacje i dzienniki ([szczegóły](lessons/2026-12-12-biome-formats-markdown.md)).
- 2026-12-12 — `pnpm` może nie być w `PATH`: uruchamiaj go przez `corepack pnpm …`, a skrypty, które wołają `pnpm` wewnątrz, przez katalog tymczasowy z shimem `pnpm` → `exec corepack pnpm "$@"` dopisany na początek `PATH`.
- 2026-12-12 — Skrypt o nazwie `setup` uruchamiaj jako `npm run setup` albo `pnpm run setup`, bo `pnpm setup` to wbudowane polecenie pnpm; świeżości instalacji pnpm 12 nie oceniaj po `node_modules/.pnpm/lock.yaml` (inna postać niż `pnpm-lock.yaml`) ani po czasie modyfikacji `.modules.yaml` (instalacja bez zmian go nie odświeża), tylko po własnym hashu wejść.
- 2026-12-12 — `minimumReleaseAge` w `pnpm-workspace.yaml` odrzuca wersje młodsze niż 3 dni; przypnij ostatnią starszą wersję (`npm view <pakiet> time --json`) zamiast dodawać wyjątek.
- 2026-12-12 — Wymagany check w ochronie `main` to `name:` joba z `ci.yml` (`Lint`, `Typecheck & build`, `Unit tests`, `E2E tests`, `Audit`); zmieniając nazwę joba, zmień też ochronę gałęzi (`gh api -X PUT repos/aczyrek/hub-cnc-website/branches/main/protection`), inaczej PR-y czekają w nieskończoność na nieistniejący check.
- 2026-12-12 — `actions/setup-node@v5` przy polu `packageManager` sam włącza cache pnpm i pada, zanim `corepack enable` zainstaluje pnpm; ustaw `package-manager-cache: false` (albo zainstaluj pnpm przed setup-node).

## Kod i architektura

- 2026-12-12 — Przed podbiciem TypeScript sprawdź `npm view @astrojs/check peerDependencies`. W grudniu 2026 `@astrojs/check` 0.9.12 obsługuje tylko TS ^5 i ^6, choć TS 7 jest już wydany.

- 2026-12-12 — TypeScript 7 (natywny) nie eksportuje klasycznego JS API (`require('typescript')` zwraca tylko wersję), a `next build` z niego korzysta; w projekcie Next.js zostań przy TS 6.x, dopóki Next nie ogłosi wsparcia TS 7.

- 2026-12-12 — Kod z efektami przy imporcie testuj przez `vi.stubEnv` + `vi.resetModules()` + dynamiczny `import()`, dane JSON podmieniaj `vi.mock` w osobnym pliku testu, a logikę nieosiągalną przez publiczne API wydzielaj do czystej funkcji; pliki tras Next.js i `next/link` renderują się w Vitest przez `renderToStaticMarkup` ([szczegóły](lessons/2026-12-12-unit-testing-next-modules.md)).

## Środowisko i wdrożenie
