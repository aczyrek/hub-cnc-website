# Biome 2.6 formatuje pliki Markdown

Data: 2026-12-12
Kontekst: scaffold monorepo Next.js (.ai/runs/2026-12-12-nextjs-monorepo.md)

## Objawy

Po `biome check --write .` zmieniły się pliki w `.ai/` (specyfikacje, dzienniki, szablony): tabele zostały wyrównane spacjami, a w dziennikach zmienione zostały wcześniejsze wpisy.

## Przyczyna

Biome 2.6 obsługuje Markdown i domyślnie formatuje każdy plik objęty `files.includes`. Dzienniki w `.ai/runs/` są tylko do dopisywania, więc automatyczny formatter łamie zasadę z `AGENTS.md`.

## Rozwiązanie

W `biome.json`: `"files": { "includes": ["**", "!**/.ai", "!**/*.md", ...] }`. Zmienione pliki przywrócono przez `git checkout -- .ai/`.

## Jak zapobiegać

- Po pierwszym uruchomieniu formattera na nowym narzędziu sprawdź `git status` i upewnij się, że nie zmienił plików spoza kodu.
- Nie usuwaj wykluczeń `.ai` i `*.md` z `biome.json`.
