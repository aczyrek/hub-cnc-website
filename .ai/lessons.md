# Wnioski (lessons learned)

Indeks ustaleń, wniosków i usprawnień zapisywanych przez agentów AI i ludzi. Czytaj go przed rozpoczęciem każdego zadania. Zasady opisuje [AGENTS.md](../AGENTS.md#4-wnioski-ailessonsmd-ailessons).

Format wpisu: `- YYYY-MM-DD — <wniosek w jednym zdaniu> ([szczegóły](lessons/YYYY-MM-DD-slug.md))`

## Proces i narzędzia

- 2026-12-12 — Gdy WebSearch lub WebFetch są zablokowane (tryb headless cezar), wersje pakietów sprawdzaj przez `npm view <pakiet> version`, a API biblioteki w plikach `.d.ts` pobranych przez `npm pack` do katalogu tymczasowego. Zadań badawczych (np. analizy konkurencji) nie uzupełniaj z pamięci: oznacz sekcję jako niewykonaną i zostaw ramę do wykonania w sesji z dostępem do sieci.

- 2026-12-12 — Biome 2.6 formatuje też Markdown, więc `biome.json` musi wykluczać `**/*.md` i `.ai`; inaczej `biome check --write` przepisuje specyfikacje i dzienniki ([szczegóły](lessons/2026-12-12-biome-formats-markdown.md)).
- 2026-12-12 — `pnpm` może nie być w `PATH`: uruchamiaj go przez `corepack pnpm …`, a skrypty, które wołają `pnpm` wewnątrz, przez katalog tymczasowy z shimem `pnpm` → `exec corepack pnpm "$@"` dopisany na początek `PATH`.
- 2026-12-12 — `minimumReleaseAge` w `pnpm-workspace.yaml` odrzuca wersje młodsze niż 3 dni; przypnij ostatnią starszą wersję (`npm view <pakiet> time --json`) zamiast dodawać wyjątek.
- 2026-12-12 — `actions/setup-node@v5` przy polu `packageManager` sam włącza cache pnpm i pada, zanim `corepack enable` zainstaluje pnpm; ustaw `package-manager-cache: false` (albo zainstaluj pnpm przed setup-node).

- 2026-12-12 — Nadpisanie skilla zewnętrznego (open-mercato/skills) to `.ai/skills/<skill>/SKILL.md`; wspólny skill czyta je na początku i stosuje na swoim przepływie, więc plik tylko dodaje reguły i nie powtarza ani nie zmienia kroków skilla. Wzór: `gh api repos/open-mercato/open-mercato/contents/.ai/skills/om-code-review/SKILL.md`.
- 2026-12-12 — PR otwieraj na gałąź z `baseBranch` w `.ai/agentic.config.json` (obecnie `ai-workflow-structure`), a nie na domyślną `main` z gita. `main` jest daleko w tyle, więc PR na nią ciągnie cudze commity, a scalenie `main` do gałęzi PR psuje pliki, np. `package.json`.
- 2026-12-12 — W workflowach cezara (`version: 2`) `github.draft-pr` wychodzi portem `created`, a `github.wait-ci` portami `green`/`red`/`timeout`, nie `done`/`pass`; porty sprawdzaj w `NODE_PORTS` w `dist/workflows/graph.js` pakietu `@open-mercato/cezar` i waliduj graf jego `graphIssues` przed zapisaniem.
- 2026-12-12 — Workflow GitHub Actions sprawdzaj lokalnie przez `uvx --from actionlint-py actionlint <plik>` (actionlint nie jest zainstalowany ani w devDependencies); reguły CI dla workflowów: `uvx semgrep scan --config p/github-actions <plik>`.
- 2026-12-12 — macOS nie ma polecenia `timeout`, więc `timeout 60 find …` kończy się od razu błędem `command not found`, a w potoku wygląda jak pusty wynik; na macOS ustaw limit czasu w narzędziu, które uruchamia polecenie.

- 2026-12-12 — DAST lokalnie bez Dockera: rozpakuj `ZAP_<wersja>_Crossplatform.zip` (wymaga Javy) i uruchom `zap.sh -cmd -autorun plan.yaml`. W planie Automation Framework job `alertFilter` musi stać przed skanem, a katalog `reportDir` musi istnieć ([szczegóły](lessons/2026-12-12-zap-automation-framework.md)).
- 2026-12-12 — `next dev` (Next 16) tworzy w `packages/app/` plik `AGENTS.md` z regułami Next.js (`generate-agent-files.js`); użytkownik zdecydował, że plik jest wersjonowany, więc commituj jego zmiany zamiast je usuwać.

## Kod i architektura

- 2026-12-12 — Next.js (self-hosted) nie dodaje nagłówków z `headers()` do odpowiedzi przekierowań (z `redirects()` i ukośnika końcowego), bo `resolve-routes.js` zwraca dla nich `resHeaders: null`. Nagłówki bezpieczeństwa sprawdzaj osobno dla 308.
- 2026-12-12 — W Playwright `request.get('//host')` to adres bez protokołu, a nie ścieżka; surowe ścieżki (`//`, `\`) wysyłaj przez `node:http`. Po zablokowanym przez CSP `form.submit()` lokatory czekają na nawigację, więc stan strony czytaj przez `page.evaluate`.

- 2026-12-12 — Dla aktywnej strony stosuj wariant Tailwind `aria-[current=page]:` i testuj styl w przeglądarce, bo `aria-current:` wymaga wartości `true`.
- 2026-12-12 — W pakiecie budowanym przez Turbopack nie twórz ścieżki katalogu przez `new URL('dir/', import.meta.url)`, bo Next traktuje to jako import zasobu i build kończy się błędem module-not-found. Użyj `join(dirname(fileURLToPath(import.meta.url)), …)`.
- 2026-12-12 — Odczyt tokenu koloru z eksportu CSS przez `require.resolve` wykonuj w konfiguracji Next.js, ponieważ w layoucie Turbopack próbuje włączyć CSS do modułu JS.

- 2026-12-12 — Przed podbiciem TypeScript sprawdź `npm view @astrojs/check peerDependencies`. W grudniu 2026 `@astrojs/check` 0.9.12 obsługuje tylko TS ^5 i ^6, choć TS 7 jest już wydany.

- 2026-12-12 — TypeScript 7 (natywny) nie eksportuje klasycznego JS API (`require('typescript')` zwraca tylko wersję), a `next build` z niego korzysta; w projekcie Next.js zostań przy TS 6.x, dopóki Next nie ogłosi wsparcia TS 7.

- 2026-12-12 — Rozdzielaj zakres wdrożenia epiku od wymagań kolejnych epików użytych do weryfikacji wspólnych prymitywów (E01–E05).

- 2026-12-12 — W testach E2E adresy z `sitemap.xml` zamieniaj na ścieżki (`new URL(loc).pathname`), bo `<loc>` zawiera origin witryny, a nie port serwera Playwright.
- 2026-12-12 — Zanim napiszesz test E2E ścieżki z zadania, sprawdź w kodzie i na gałęziach, czy funkcja jest wdrożona; spec `approved` nie oznacza istniejącej trasy (E04 nie miał jeszcze `/wycena/`).

## Środowisko i wdrożenie
- 2026-12-12 — W Storybooku 11 addon-vitest automatycznie ładuje preview i dodatki z main.ts. Ponowne wywołanie setProjectAnnotations w setupFiles przerywa testy.
- 2026-12-12 — W testach Storybooka używaj natywnego DragEvent z DataTransfer do upuszczania plików. Po userEvent.upload nie nadpisuj input.files tą samą listą, bo biblioteka testowa udostępnia ją przez getter.
- 2026-12-12 — Podgląd localhost w cezarze uruchamiaj na macOS w sesji użytkownika przez launchctl submit, jeśli ma działać po zakończeniu zadania. Samo detached i unref nie wystarcza. Sprawdź rodzica procesu i odpowiedź HTTP.
- 2026-12-12 — Przy prezentacji design systemu rozróżniaj gotowe komponenty od ekranów złożonych w aplikacji i przed podaniem adresu porównaj widoczne sekcje z planszami.
- 2026-12-12 — Po przeniesieniu trasy App Routera uruchom `corepack pnpm --filter @hub-cnc/app exec next typegen` przed pnpm verify, żeby walidator .next/types nie odwoływał się do starej ścieżki.
- 2026-12-12 — Po wprowadzeniu pierwszej Server Action sprawdź status odrzucenia obcego POST. Next.js 16 może zwrócić 500 przed akcją, dlatego w projekcie proxy zwraca 403 przed jej wywołaniem.
- 2026-12-12 — Dla formularza z Server Action sprawdzaj w E2E także odrzucenie po utracie sesji. Kontrola Origin i token CSRF powiązany z sesją są niezależnymi zabezpieczeniami.
