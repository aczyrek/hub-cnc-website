# Ekrany HUB-CNC

Cele: wdrożyć strony według czterech plansz i sprawdzić trzy szerokości ekranu.
Specyfikacja: [Ekrany HUB-CNC](../specs/implemented/2026-12-12-strony-hub-cnc.md)
Status: done

### 2026-12-12
Strona główna, układ mobilny i podgląd zapytania z plikiem. Wniosek o weryfikacji pełnych ekranów i uruchamianiu localhost w sesji użytkownika. Mapa jako odnośnik, zdjęcia jako sloty.
Przeszły pnpm verify (60 E2E), skaner i 84 testy Storybooka. Chromium 1440/768/390 bez przepełnienia. Podgląd noindex poza sitemap.
Do zrobienia: szablon usług i formularz.

### 2026-12-12
Etap 2 po #29. Szablon usług, dane, CTA, przekierowanie i aktualizacja E02. Wniosek o next typegen po przeniesieniu trasy. Szkic frezowania dostępny w next dev.
Przeszły pnpm verify (60 E2E), skaner i 84 testy Storybooka. Toczenie i frezowanie sprawdzone przy 1440/768/390, CI #29 zielone.
Do zrobienia: pełny formularz z symulacją.

### 2026-12-12
Etap 3 po #30. Formularz, sprawdzanie danych w core i na serwerze, potwierdzenie, informacja o prywatności, warianty UI. E04 pozostaje otwarte dla produkcji. Zapisano wniosek o 403 w proxy.
Przeszły pnpm verify (Biome, typy, 14 testów skryptów, 59 Vitest, build Next, 68 E2E), skaner, build i 88 testów Storybooka. CI #30 zielone.
Chromium 1440/768/390, 18 zrzutów, metadane, fokus, cele dotyku i przejście STEP od strony głównej do symulacji. Poczty nie wysyłano.
Do zrobienia: nic.

### 2026-12-12
Po raporcie DAST #31 dodano sesyjny token CSRF, odświeżono informację o cookies, zaktualizowano E04 i zapisano wniosek o teście po utracie sesji. Tylko zapytanie wymaga dynamicznego renderowania.
Przeszły pnpm verify (70 E2E), skaner i 88 testów Storybooka. Potwierdzono poprawne przejście od home z plikiem STEP i trzy stany na każdej szerokości.
Do zrobienia: nic.
