# Kontrola tokenów i dostępności w CI

Cele: wykrywanie wartości spoza tokenów i blokowanie naruszeń dostępności stories.
Specyfikacja: [Kontrola tokenów](../specs/implemented/2026-12-12-design-system-ci.md)
Status: done

### 2026-12-12
Zakres: skaner i testy, job design-system, kolor metadanych z CSS, stories Container i SkipLink.
Decyzje: Storybook React z Vite i dodatkami a11y oraz Vitest wymaga środowiska Vitest Browser z Playwrightem do kontroli axe w Chromium. Wyłączono skrypt instalacji esbuild i zapisano wniosek o automatycznym preview.
Weryfikacja: po kolizji równoległych buildów osobny pnpm verify przeszedł (lint, typy, 4 testy skanera, 13 Vitest, build, 16 E2E desktop/mobile). Brak formularza w aplikacji. Storybook 2/2, próbny button-name i naruszenia w obu pakietach blokują. YAML sprawdzony lokalnie, bez uruchamiania GitHub Actions.
Do zrobienia: nic.

### 2026-12-12
Publikacja PR #16 do ai-workflow-structure. Konfigurację procesu wydzielono do #17.
Weryfikacja: pnpm verify, skaner, obie stories i oba joby GitHub Actions przeszły dla 11b8612.
Do zrobienia: nic.

## Progress
PR: #16

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Kontrola systemu wizualnego

- [x] 1.1 Dodać skaner i jego testy — 11b8612
- [x] 1.2 Uruchomić Storybook z axe i osobny job CI — 11b8612
