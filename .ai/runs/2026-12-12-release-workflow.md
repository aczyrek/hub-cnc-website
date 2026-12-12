# Ręcznie uruchamiany workflow wydania (GitHub Release)

Cele:
- Workflow `Release` (`workflow_dispatch`) z wyborem wersji: `patch`, `minor`, `major` albo własny numer.
- Podbicie pola `version` we wszystkich plikach `package.json` (root i `packages/*`).
- Wpis wydania z `CHANGELOG.md` (sekcja `[Unreleased]` → `[X.Y.Z] - data`) jako opis GitHub Release.
- Tag `vX.Y.Z` do powrotu do wersji; istniejący tag przerywa wydanie i nigdy nie jest nadpisywany.
Specyfikacja: brak (zadanie od użytkownika przez `/om-auto-create-pr`; plan wykonania poniżej)
Status: done

## Plan wykonania

Cel: jedno kliknięcie w Actions wydaje wersję: commit z podbitymi wersjami i changelogiem, tag `vX.Y.Z`, GitHub Release z notatkami z changeloga.

Zakres:
- `scripts/release.mjs` (czysty Node, bez nowych zależności): obliczenie wersji, walidacja, podbicie `package.json`, przepisanie `CHANGELOG.md`, zapis notatek; testy w `scripts/release.test.mjs` (`node --test`, już w `pnpm test`).
- `.github/workflows/release.yml`: `workflow_dispatch` z wejściami `bump` (choice) i `version` (tekst), kontrola istnienia taga lokalnie i na `origin`, commit `chore(release): vX.Y.Z`, tag z adnotacją, `git push --atomic` bez `--force`, `gh release create --verify-tag`.
- `CHANGELOG.md` w formacie Keep a Changelog z sekcją `[Unreleased]`; root `package.json` dostaje `version: 0.0.0`.
- Opis procesu w `README.md`.

Poza zakresem: wdrożenie strony, automatyczne generowanie changeloga z commitów, publikacja pakietów npm.

Ryzyka: ochrona gałęzi może blokować push `GITHUB_TOKEN` (wtedy trzeba dodać wyjątek dla Actions albo PAT); workflow nie da się uruchomić lokalnie, więc logikę sprawdzają testy skryptu i `actionlint`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Skrypt wydania

- [x] 1.1 scripts/release.mjs z testami — 7356dca
- [x] 1.2 CHANGELOG.md i wersja w root package.json

### Phase 2: Workflow i dokumentacja

- [x] 2.1 .github/workflows/release.yml
- [x] 2.2 Opis wydawania w README.md

---

### 2026-12-12
Zakres: dziennik z planem wykonania (pierwszy commit zadania, szkic PR).
Decyzje/pułapki: odstępstwo od AGENTS.md (punkt 2): użytkownik zlecił autonomiczne `/om-auto-create-pr`, więc zamiast specyfikacji czekającej na akceptację jest plan w dzienniku, a akceptacja następuje w PR. Poprzednia sesja przerwana limitem użycia, nie zostawiła zmian. PR na `ai-workflow-structure` (`baseBranch`).
Do zrobienia: fazy 1 i 2.

### 2026-12-12
Zakres: `scripts/release.mjs` (wersja, podbicie `package.json`, przeniesienie `[Unreleased]` w `CHANGELOG.md`, notatki, `GITHUB_OUTPUT`) i `scripts/release.test.mjs`.
Decyzje/pułapki: bez nowych zależności (czysty Node 24: `globSync`, `parseArgs`). Własna wersja musi być poprawnym semver i większa od obecnej, przez co nie da się cofnąć ani powtórzyć wersji. Pusta sekcja `[Unreleased]` przerywa wydanie. Weryfikacja: `node --test scripts/release.test.mjs` 8/8, `biome ci scripts/` OK.
Do zrobienia: `CHANGELOG.md`, wersja w root, workflow, README.

### 2026-12-12
Zakres: `CHANGELOG.md` (Keep a Changelog, `[Unreleased]` z dotychczasowym zakresem), `version: 0.0.0` w root `package.json`, `.github/workflows/release.yml`, sekcja „Wydania” w `README.md`, wniosek o actionlint.
Decyzje/pułapki: dane wejściowe trafiają do skryptu przez `env`, nie przez `${{ }}` w `run`. Tag sprawdzany lokalnie i na `origin`, a `git push --atomic` bez `--force` dodatkowo odrzuca tag, który pojawił się w międzyczasie. `concurrency: release`, zadanie tylko z gałęzi. Workflow nie był uruchomiony w GitHub Actions (możliwe dopiero po scaleniu; ochrona gałęzi może blokować push `GITHUB_TOKEN`).
Weryfikacja: `pnpm verify` OK (node --test 12/12, Vitest 50/50, build, E2E 56/56), `check:design-tokens` OK, `test:storybook` 2/2, actionlint OK, Semgrep (github-actions, javascript, secrets) 0 znalezisk, symulacja `--bump minor` lokalnie: 5 manifestów 0.1.0, changelog i notatki poprawne, `biome ci .` OK (cofnięta).
Do zrobienia: przegląd PR.

### 2026-12-12
Zakres: poprawki po przeglądzie PR #27 (`om-auto-review-pr --autofix`): numer wpisany przy `bump` innym niż `custom` przerywa wydanie zamiast być ignorowany; README opisuje ręczne utworzenie Release, gdy tag już wypchnięto.
Weryfikacja: `node --test` 12/12, `pnpm check` OK, Vitest 50/50 (build i E2E bez zmian względem poprzedniego wpisu, bo zmiana dotyczy tylko `scripts/` i README).
Do zrobienia: nic.
