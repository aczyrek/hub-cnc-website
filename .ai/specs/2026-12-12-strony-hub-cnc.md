# Ekrany HUB-CNC według plansz

Status: in-progress
Utworzono: 2026-12-12
Dziennik: .ai/runs/2026-12-12-strony-hub-cnc.md (od pierwszego commita)

## Kontekst i cel

Źródłem wyglądu są HANDOFF.md oraz Main, Mobile-glowna, Usluga-toczenie i Zapytanie z załączników. Biblioteka [UI](implemented/2026-12-12-hub-cnc-design-system.md) dostarcza elementy. Obecna aplikacja ma dotychczasowe widoki oferty i kontaktu. Celem jest odtworzenie całych ekranów na trasach aplikacji.

- Jako zaopatrzeniowiec chcę wskazać rysunek na stronie głównej, zachować go przy przejściu do zapytania, poprawić błędy i otrzymać potwierdzenie z numerem sprawy.
- Jako inżynier chcę porównać zakresy maszyn, parametry usługi i materiały na telefonie i komputerze, zanim poproszę o wycenę.

## Projekt i etapy

Każdy etap kończy osobny PR. Najpierw przygotować lokalny podgląd. Przed publikacją obowiązują warunki E01, E02 i E04. Brakujące dane i zdjęcia pozostają oznaczone zgodnie z planszami. Nie publikować szkiców usług ani nie podawać fikcyjnych parametrów.

1. **Strona główna i układ mobilny.** W packages/app zmienić SiteHeader, SiteFooter i HomeView. Użyć Header, Footer i StickyMobileCta z packages/ui. Ułożyć nawigację kotwicową, hero z nagłówkiem, zdjęciem, wyborem plików i poufnością, tabelę usług, cztery kroki procesu, ciemny park maszynowy, realizacje, kontakt z mapą i stopkę. Przy 390 px zastosować kolejność z Mobile-glowna, menu 44 × 44 px, listy zamiast szerokich tabel i stałe CTA z miejscem na dole strony. W lokalnym podglądzie połączyć CTA i wybór pliku z podstawowym widokiem zapytania. Nie wypuszczać martwych linków.
2. **Szablon usług.** Zacząć od toczenia CNC. Wspólny widok dla trzech usług z danych oferty. Okruszki, hero z listą i zdjęciem, tabela parametrów, materiały, ciemny pas CTA. Zachować istniejące kontakty. Proponowane adresy docelowe to /uslugi/[slug]/ i /zapytanie/. W core zmienić ROUTES, w app trasy, canonical, sitemap, przekierowania i testy. Usunąć odwrotne przekierowanie przed skierowaniem /oferta/[slug]/ na nowy adres. Zachować indeks /oferta/. Dla planowanego w E04 /wycena/ przewidzieć przekierowanie do /zapytanie/. Uzgodnić zmiany E02 i E04 w commitach wdrożeniowych.
3. **Zapytanie.** Widoki pusty, z błędami i potwierdzenie według Zapytanie, z panelem kolejnych kroków i odnośnikiem do polityki. Pola rysunku, materiału, ilości, terminu, uwag, imienia i nazwiska, firmy, e-maila, telefonu i zgody. Zachować możliwość kontaktu bez CAD. Przenieść pliki w pamięci podczas nawigacji klienta, bez trwałego zapisu. PDF, STEP, DXF, DWG, do pięciu plików. Wspólny Zod w core dla klienta i serwera, dodatkowa kontrola plików na serwerze zgodnie z E04. Limit [LIMIT] wymaga potwierdzenia przed publikacją. Komunikaty „Wybrany plik musi być w formacie PDF, STEP, DXF lub DWG” i „Wpisz adres e-mail w formacie nazwa@firma.pl” pozostają bez zmian. Cztery dodatkowe komunikaty ze Storybooka do potwierdzenia. ErrorSummary kieruje do pól, błędy są nad polami. W podglądzie wyraźnie oznaczyć symulację wysyłki i wyniku. Integracja produkcyjna zgodnie z E04, poza lokalnym podglądem.

## Kryteria akceptacji

- [ ] Widoki korzystają z packages/ui i tokenów. Dane w packages/content przechodzą walidację, treść interfejsu pochodzi z i18n. Zachowano oznaczenia [DO UZUPEŁNIENIA], [—], [LIMIT] i [CZAS ODPOWIEDZI] tam, gdzie brakuje danych.
- [ ] Każda strona ma jedno H1, title, meta description i canonical. LocalBusiness na stronie głównej zawiera Krasne 961A, 36-007 Krasne.
- [ ] W każdym PR porównać zrzuty aplikacji z odpowiednią planszą przy 1440, 768 i 390 px, wymienić różnice i sprawdzić klawiaturę, kontrast, cele 44 px i brak zasłoniętego fokusu.
- [ ] Sprawdzić ścieżki obu użytkowników, stare linki, wybór i zachowanie pliku, walidację po obu stronach oraz trzy stany formularza. Uruchomić pnpm verify, skaner tokenów i testy Storybooka. Nowe trasy objąć Playwright i axe.
