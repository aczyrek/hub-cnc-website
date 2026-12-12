# Specyfikacje fundamentu i zapytania

Cele:
- Zweryfikować zakres E01–E05 z briefem i opisać historie oraz wspólne mechanizmy.
Specyfikacja: [E01](../specs/2026-12-12-e01-page-primitives.md), [E04](../specs/2026-12-12-e04-inquiry.md)
Status: done

---

### 2026-12-12
Zakres: dwa szkice do akceptacji, 15 historii i modele danych. Bez zmian aplikacji.
Decyzje: po doprecyzowaniu epików formularz przypisano E04. Wniosek w lessons.md oddziela zakres od przykładów przyszłych zastosowań.
Weryfikacja: niezależny przegląd zakresu, kontrola odnośników, oba grafy w Chromium. pnpm verify obecnej aplikacji przeszedł (13 unit, 16 E2E, build i check). Przyszłe funkcje nie są zaimplementowane.
Do zrobienia: nic

### 2026-12-12 — korekta po przeglądzie
Zakres: uproszczono szkice E01 i E04, model E01 i powiązane zapisy briefu, monorepo i standardów.
Decyzje: lokalna para JSON/MDX, SSG, bez progu czasu i fikcyjnego sukcesu, fake tylko lokalnie i w testach, 4 MB łącznie, limiter po wykryciu spamu.
Weryfikacja: pnpm verify obecnej aplikacji przeszedł (check, unit, build, 16 E2E), sprawdzono ścieżki odnośników, składnię skryptów modeli i diff. Bez wdrożenia i prób poczty na hostingu.
Do zrobienia: nic

### 2026-12-12 — akceptacja po wywiadzie
Zakres: użytkownik zatwierdził E01 i E04. Uzgodniono brief i standardy z dziewięcioma decyzjami.
Decyzje: prywatny podgląd ze szkicami i symulacją, telefon przy pilnych sprawach, ręczne ponowienie i dosyłanie plików. Cel obejmuje również dokumentację dosłaną.
Weryfikacja: pnpm verify obecnej aplikacji (check, 13 unit, build, 16 E2E), statusy, ścieżki linków, nowa kotwica i diff poprawne. Bez implementacji i prób na hostingu.
Do zrobienia: nic

### 2026-12-12 — #20, test bazowy
Zakres: sprawdzenie metadanych home, stopki i powrotu przez nawigację z 404 przed zmianą aplikacji.
Decyzje i kontrola: zatwierdzono przekrój z jedną usługą. Bazowy pnpm verify przeszedł (Biome, typy, 4 testy skryptów, 13 Vitest, build i 18 E2E).
Do zrobienia: strona usługi, wspólne UI, dane firmy, SEO i weryfikacja.

### 2026-12-12 — #20, pionowy przekrój
Zakres: rozszerzenie E01 na życzenie użytkownika o Toczenie CNC, dane, tokeny i komponenty UI, nawigacja, stopka, SEO. Pełna E01 pozostaje otwarta.
Decyzje: schema-dts 1.1.5 sprawdza typ LocalBusiness bez kodu w przeglądarce. Pominięto niepotwierdzone dane. Wnioski o Turbopack i aria-current w lessons.md.
Kontrola: po poprawieniu importu CSS, izolacji server-only w teście i stylu linku przeszły Biome, typy, 4 testy skryptów, 15 Vitest, build, 24 E2E z axe, tokeny i 2 Storybook. Chromium 390 i 1440 px, formularza E04 jeszcze nie ma.
Do zrobienia: nic
