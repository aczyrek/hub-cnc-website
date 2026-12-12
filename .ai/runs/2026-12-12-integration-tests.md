# Testy integracyjne Playwright (Given–When–Then)

Cele:
- (1) strona usługi → formularz → wysłanie zapytania z PDF → potwierdzenie,
- (2) formularz z błędnymi danymi oraz plikiem niedozwolonego typu lub zbyt dużym,
- (3) awaria wysyłki e-mail (zamockowany dostawca zwraca błąd) i komunikat dla użytkownika,
- (4) każda strona z sitemap.xml zwraca 200 i ma title, meta description i jeden h1,
- testy działają w CI.
Specyfikacja: brak (scenariusze 1–3 dotyczą [E04](../specs/2026-12-12-e04-inquiry.md))
Status: done

---

### 2026-12-12
Zakres: `packages/app/e2e/sitemap-seo.spec.ts`, czyli scenariusz 4. Lista stron jest czytana z działającego `sitemap.xml`, więc obejmuje też przyszłe strony.
Decyzje/pułapki: `<loc>` zawiera origin witryny (`localhost:3000`), a nie port serwera testowego, dlatego test bierze z niego tylko ścieżkę. Scenariusze 1–3 wstrzymane: formularza E04 (`/wycena/`, `domains/inquiry`, Mailer) nie ma na żadnej gałęzi, istnieje tylko specyfikacja.
Weryfikacja: `CI=1 playwright test` 44/44, nowy test `--repeat-each 5` 10/10, `pnpm check` i `pnpm test` (46) zielone. CI uruchamia już `pnpm test:e2e`.
Do zrobienia: scenariusze 1–3 po wdrożeniu E04 (albo razem z nim), zależnie od decyzji użytkownika.

### 2026-12-12
Zakres: zamknięcie zadania na scenariuszu 4.
Decyzje/pułapki: użytkownik zdecydował, że scenariusze 1–3 wejdą do osobnego zadania E04 jako część kryteriów ukończenia.
Do zrobienia: nic

### 2026-12-12
Zakres: scenariusze 1–3 dopisane do punktu 3 planu weryfikacji w specyfikacji E04, aby zadanie E04 objęło je kryteriami ukończenia.
Decyzje/pułapki: zmiana dotyczy tylko planu weryfikacji; status specyfikacji bez zmian (`approved`).
Do zrobienia: nic
