# Kontrola tokenów i dostępności w CI

Cele: wykrywanie wartości spoza tokenów i blokowanie naruszeń dostępności stories.
Specyfikacja: [Kontrola tokenów](../specs/implemented/2026-12-12-design-system-ci.md)
Status: done

### 2026-12-12
Zakres: skaner i testy, job design-system, kolor metadanych z CSS, stories Container i SkipLink.
Decyzje: Storybook React z Vite i dodatkami a11y oraz Vitest wymaga środowiska Vitest Browser z Playwrightem do kontroli axe w Chromium. Wyłączono skrypt instalacji esbuild i zapisano wniosek o automatycznym preview.
Weryfikacja: po kolizji równoległych buildów osobny pnpm verify przeszedł (lint, typy, 4 testy skanera, 13 Vitest, build, 16 E2E desktop/mobile). Brak formularza w aplikacji. Storybook 2/2, próbny button-name i naruszenia w obu pakietach blokują. YAML sprawdzony lokalnie, bez uruchamiania GitHub Actions.
Do zrobienia: nic.
