# Wnioski (lessons learned)

Indeks ustaleń, wniosków i usprawnień zapisywanych przez agentów AI i ludzi. Czytaj go przed rozpoczęciem każdego zadania. Zasady opisuje [AGENTS.md](../AGENTS.md#4-wnioski-ailessonsmd-ailessons).

Format wpisu: `- YYYY-MM-DD — <wniosek w jednym zdaniu> ([szczegóły](lessons/YYYY-MM-DD-slug.md))`

## Proces i narzędzia

- 2026-12-12 — Gdy WebSearch lub WebFetch są zablokowane (tryb headless cezar), wersje pakietów sprawdzaj przez `npm view <pakiet> version`, a API biblioteki w plikach `.d.ts` pobranych przez `npm pack` do katalogu tymczasowego.

## Kod i architektura

- 2026-12-12 — Przed podbiciem TypeScript sprawdź `npm view @astrojs/check peerDependencies`. W grudniu 2026 `@astrojs/check` 0.9.12 obsługuje tylko TS ^5 i ^6, choć TS 7 jest już wydany.

## Środowisko i wdrożenie
