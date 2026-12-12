# Kontrola tokenów i dostępności komponentów

Status: implemented
Utworzono: 2026-12-12

## Zakres zaakceptowany przez użytkownika
Skrypt sprawdza packages/app i packages/ui pod kątem HEX, RGB, HSL, OKLCH, palety Tailwind i odstępów poza wielokrotnościami 4 px. Pomija definicje tokenów w @theme. Raportuje plik, linię i wartość oraz zwraca kod 1 przy naruszeniach.
Osobny job design-system instaluje zależności przez pnpm i Chromium z zależnościami systemowymi. Uruchamia skaner i testy Storybooka dla Container i SkipLink w Vitest z axe.

## Weryfikacja
Testy pozytywne i negatywne skanera, testy stories z blokowaniem naruszeń dostępności i pnpm verify.
