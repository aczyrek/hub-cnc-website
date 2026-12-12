# Instalator projektu `npm run setup`

Status: implemented
Utworzono: 2026-12-12
Dziennik: .ai/runs/2026-12-12-setup-installer.md
Zgłoszenie: #7

## Kontekst i problem

Po sklonowaniu repozytorium trzeba ręcznie wykonać kroki z sekcji „Uruchomienie” w `README.md`: przygotować pnpm, zainstalować zależności, utworzyć `packages/app/.env` i zbudować projekt. Łatwo pominąć krok albo wykonać go w złej kolejności. Dotyczy to ludzi i agentów AI, którzy często startują w świeżym worktree.

## Cele

- Jedno polecenie `npm run setup`, które przygotowuje środowisko od zera.
- Idempotencja: ponowne uruchomienie pomija wykonane kroki i mówi, dlaczego je pominęło.
- Kroki ręczne zostają w `README.md` jako alternatywa.

## Poza zakresem

- Instalacja przeglądarek Playwright i uruchamianie testów E2E.
- Instalacja Node lub corepack. Skrypt tylko sprawdza wersję Node.
- Interaktywne wypełnianie wartości w `.env`.
- Zmiany w CI.

## Wymagania

1. `npm run setup` (i `pnpm run setup`) uruchamia `node scripts/setup.mjs`. Skrypt korzysta tylko z modułów wbudowanych w Node, bo działa, zanim zależności są zainstalowane.
2. **Krok 0, Node:** wersja główna Node musi być ≥ wersji z `.nvmrc`. W przeciwnym razie skrypt kończy się błędem i nie wykonuje kolejnych kroków.
3. **Krok 1, zależności:** `corepack pnpm install --frozen-lockfile`. Po udanej instalacji skrypt zapisuje w `node_modules/.hub-cnc-setup-install` hash SHA-256 plików wejściowych instalacji: root `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` i `packages/*/package.json`. Krok jest pomijany, gdy zapisany hash zgadza się z bieżącym. Plików stanu pnpm nie da się do tego użyć: w pnpm 12 `node_modules/.pnpm/lock.yaml` ma inną postać niż `pnpm-lock.yaml`, a instalacja bez zmian nie odświeża `node_modules/.modules.yaml`.
4. **Krok 2, `.env`:** gdy `packages/app/.env` nie istnieje, powstaje jako kopia `packages/app/.env.example`. Istniejącego pliku skrypt nigdy nie nadpisuje, także z `--force`. Gdy w `.env` brakuje kluczy z `.env.example`, skrypt wypisuje same nazwy tych kluczy, bez wartości.
5. **Krok 3, build:** `corepack pnpm build`. Krok jest pomijany, gdy `packages/app/.next/BUILD_ID` jest nowszy niż każdy plik wejściowy, czyli pliki w `packages/` (bez katalogów `node_modules`, `.next`, `coverage`, `test-results`, `playwright-report` i bez generowanych plików `next-env.d.ts`, `*.tsbuildinfo`, `.DS_Store`, które `next dev` i `tsc` przepisują bez zmiany źródeł) oraz root `package.json` i `pnpm-lock.yaml`.
6. `--force` (`npm run setup -- --force`) wykonuje kroki 1 i 3 bez sprawdzania, czy są aktualne.
7. Każdy krok wypisuje jedną linię: `✔ <krok>: wykonano`, `↷ <krok>: pominięto (<powód>)` albo `✖ <krok>: <błąd>`. Pierwszy błąd przerywa skrypt z kodem wyjścia 1.
8. Polecenia pnpm idą przez `corepack`, z `COREPACK_ENABLE_DOWNLOAD_PROMPT=0`, żeby pobranie pnpm nie czekało na odpowiedź. Na Windows ze `shell: true`. Root skrypt `build` sam wywołuje `pnpm`, więc na czas polecenia skrypt dopisuje na początek `PATH` katalog tymczasowy ze shimami `pnpm` i `pnpm.cmd`, które przekazują wywołanie do `corepack pnpm`. Po zakończeniu polecenia katalog jest usuwany.

## Projekt rozwiązania

- `scripts/setup.mjs` to cienki punkt wejścia: czyta `process.argv`, wywołuje `runSetup()` i ustawia `process.exitCode`.
- `scripts/lib/setup.mjs` zawiera czyste funkcje decyzyjne (`installInputsHash`, `isInstallFresh`, `isBuildFresh`, `missingEnvKeys`, `parseMajor`, `pnpmEnv`), funkcję `runPnpm` (corepack ze shimem) i `runSetup({ root, force, exec, log, nodeVersion })`. `exec` i `log` są wstrzykiwane, więc testy nie uruchamiają pnpm.
- Testy: `scripts/lib/setup.test.mjs` (Vitest) na katalogu tymczasowym. Root `vitest.config.ts` dostaje projekt `scripts`, a `coverage.include` dostaje `scripts/lib/**/*.mjs`, czyli obowiązuje próg 100%.
- Nazwa `setup` koliduje z wbudowanym `pnpm setup`, który konfiguruje globalny katalog binarek pnpm. Dokumentacja wskazuje więc `npm run setup` albo `pnpm run setup` i ostrzega przed `pnpm setup`. Zostawiamy nazwę z prośby użytkownika. `npm run` działa zawsze, bo npm jest instalowany razem z Node.
- Świeżość buildu oceniamy po czasach modyfikacji plików. To proste, wystarczająco dokładne lokalnie i ma `--force` jako furtkę. Przełączenie gałęzi zmienia czasy modyfikacji plików, więc build uruchomi się ponownie, i tak ma być.

## Kryteria akceptacji

- [x] W świeżym worktree `npm run setup` kończy się kodem 0, a potem `pnpm dev` i `pnpm check:prerender` działają.
- [x] Drugie uruchomienie od razu po pierwszym pomija kroki 1–3 i kończy się kodem 0.
- [x] Zmieniony ręcznie `packages/app/.env` nie zostaje nadpisany, także z `--force`.
- [x] Zmiana pliku w `packages/*/src` powoduje ponowny build przy kolejnym `setup`.
- [x] `README.md` (sekcja „Uruchomienie”) i `AGENTS.md` (tabela poleceń) opisują `npm run setup`, a kroki ręczne zostają jako alternatywa.
- [x] `pnpm verify` przechodzi, w tym 100% pokrycia `scripts/lib/`.

## Otwarte pytania

- Brak blokujących. Decyzje podjęte autonomicznie, do ewentualnej zmiany przez właściciela: nazwa `setup` (a nie `bootstrap`), ocena świeżości buildu po czasach modyfikacji, brak instalacji Chromium.

## Implementation Plan

1. `scripts/lib/setup.mjs` z funkcjami i `runSetup`, do tego `scripts/lib/setup.test.mjs`.
2. `scripts/setup.mjs` (punkt wejścia) i skrypt `setup` w root `package.json`.
3. Projekt `scripts` i `coverage.include` w `vitest.config.ts`.
4. `README.md` i `AGENTS.md`, wniosek o `pnpm setup` w `.ai/lessons.md`.
5. Weryfikacja: świeży worktree, ponowne uruchomienie, `pnpm verify`.
