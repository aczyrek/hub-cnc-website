# System wizualny HUB-CNC

## 1. Tokeny i typografia — gotowe

Wspólne tokeny w tokens.css obejmują wartości bazowe, role i ustawienia komponentów. Aplikacja używa next/font, a Storybook ładuje te same rodziny i grubości IBM Plex z Fontsource. Kontrast akcji na bieli wynosi 5,18:1, ramki pola na tle subtelnym 3,21:1.

## 2. Komponenty — gotowe

Dodano 11 komponentów. FileDropzone przekazuje poprawne pliki formularzowi bez wysyłania. Limit rozmiaru ustala aplikacja przez maxBytes. W materiałach pozostaje [LIMIT]. Budowa trasy zapytania i integracja wysyłki są osobnym zadaniem.

## 3. Storybook — gotowy

Konfiguracja i przykłady są w pakiecie ui. 42 przykłady pokazują 15 komponentów. W Docs przy każdym komponencie opisano użycie i ograniczenia.

Plansza Zapytanie zawiera tylko komunikat o nieprawidłowym formacie pliku. Teksty dla pustego pliku, rozmiaru, liczby plików i awarii w stories są propozycjami do potwierdzenia przed wdrożeniem formularza.

## 4. Weryfikacja — zakończona lokalnie

- Skaner sprawdza klasy i wartości w app oraz ui na podstawie skali tokenów. CI uruchamia skaner, testy axe i build Storybooka.
- Chromium na 1440 × 960 i 390 × 844 zaliczyło 84 przypadki Storybooka. Sprawdzono dodatkowo menu, mobilny pasek, pola, fokus po przejściu z podsumowania i błąd formatu.
- Przeszły pnpm verify (Biome, typy, 14 testów skryptów, 50 Vitest, build Next i 56 E2E), build Storybooka, skaner i actionlint. W aplikacji nie ma jeszcze formularza kontaktowego.
