# System wizualny HUB-CNC

Status: implemented
Utworzono: 2026-12-12
Dziennik: .ai/runs/2026-12-12-hub-cnc-design-system.md

## Kontekst i cel

Biblioteka ma odtwarzać wzorce z HANDOFF.md i czterech plansz w załączonym pasted-1.zip. Plansze służą do porównania wyglądu. Zachowujemy zgodność z E01 i rozwijamy istniejące kontrole design-system-ci. Budowa stron, wysyłka plików i uzupełnianie danych firmy należą do kolejnych zadań.

## Etapy i projekt

Postęp każdego etapu zapisujemy w packages/ui/POSTEP.md.

1. W packages/ui/src/tokens.css zdefiniować wartości bazowe, role z tabeli handoffu i potrzebne tokeny komponentów. Powiązać je z Tailwind i dostosować obecnych odbiorców, w tym kolor metadanych. W layoucie app podłączyć IBM Plex Sans 400–700 i Mono 400/500 przez next/font. Zachować skalę typografii i odstępów z handoffu, kontener 1240 px i marginesy wewnętrzne 32/20 px. Przy rozbieżnościach z planszami pierwszeństwo ma skala z tabeli.
2. W packages/ui/src dodać eksporty Header z menu mobilnym, Button z wariantem primary i secondary, FileDropzone, DataTable z wariantem ciemnym, ProcessSteps z czterema kolumnami i listą mobilną, MaterialChip, PictureSlot 4:3, ErrorSummary, FormField, StickyMobileCta i Footer. Teksty i adresy przekazywać przez propsy. CTA w przykładach prowadzą do /zapytanie. Jeden akcent akcji, ostre narożniki, cień wyłącznie na mobilnym pasku.
3. Przenieść konfigurację Storybooka do packages/ui/.storybook. Dla każdego komponentu pokazać warianty, stany, przykład i przeciwwskazanie do użycia. Pokazać focus i disabled przycisku oraz pustą strefę plików, przeciąganie, gotowy plik i błąd. Zachować komunikat formatu z Zapytanie. Pozostałe cztery komunikaty nie występują na planszy, dlatego są przykładami do potwierdzenia. PDF, STEP, DXF, DWG, do pięciu plików. Limit rozmiaru konfigurowalny, w treści pozostaje [LIMIT].
4. Dostosować istniejący skaner app i ui do zamkniętej skali odstępów i kolorów. Zachować raport z lokalizacją naruszenia. Objąć wszystkie stories testem axe w CI.

## Kryteria akceptacji

- [x] Tekst osiąga 4,5:1, istotne elementy UI 3:1. Wyniki obliczeń są przy tokenach. Cele dotykowe mają minimum 44 × 44 px.
- [x] Natywne button, a i label, obsługa klawiaturą, widoczny fokus, błędy nad polami i odnośniki do pól działają w przeglądarce.
- [x] Porównano komponenty z planszami na desktopie i przy 390 × 844, w tym menu, pola formularza, wybór plików i mobilny pasek.
- [x] Testy skanera obejmują wartości dozwolone i zakazane. Przechodzą skaner, testy stories, build Storybooka i pnpm verify z typami, lintem, testami, buildem aplikacji i E2E.
- [x] Po przeglądzie diffu i aktualizacji dziennika publikacja przez /om-open-pr.
