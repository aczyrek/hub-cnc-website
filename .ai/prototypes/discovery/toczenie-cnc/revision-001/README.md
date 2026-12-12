# Toczenie CNC → zapytanie z rysunkiem • 12.12.2026 • rewizja 001

Otwórz [index.html](index.html) lokalnie. Inżynier produkcji trafia z Google bezpośrednio na usługę. Sprawdza park i realizacje, dołącza fikcyjny rysunek i uzyskuje numer symulowanego zgłoszenia. „Zacznij od nowa” czyści pamięć. Używaj tylko fikcyjnych danych. Poza zakresem są Google, inne usługi, pełna polityka, poczta, serwer, wycena online i publikacja. Brak kont i stanów uprawnień. Test nie potwierdza popytu ani gotowości do wdrożenia.

## Źródła i decyzje

- Użytkownik określił ścieżkę, szerokości i oznaczenie braków. [Brief](../../../../specs/2026-12-12-product-brief.md) approved, zakres MVP zaakceptowany przez użytkownika. Brak .ai/specs/research oraz raportu panelu. Brak sugestii [SYNTHETIC].
- 9c11ca8, .ai/specs/2026-12-12-e01-page-primitives.md i 2026-12-12-e04-inquiry.md, approved. E01 dopuszcza prywatne szkice. E04 F1–F9 określa wybór usługi, zgodę, błędy i przyjęcie zapytania. §7 standardów określa 4 000 000 B. Odpowiedzialność za dane i zgodę przed publikacją ma właściciel firmy. Zmiany reguł wymagają aktualizacji odpowiedniej specyfikacji i akceptacji.
- spec/e02-e05-mvp @ 7b806e4, .ai/specs/2026-12-12-e02-offer.md, 2026-12-12-e03-credibility.md, 2026-12-12-e05-contact.md (draft). Tylko układ oferty, maszyn, realizacji i kontaktu. Autor decyzji nieokreślony. Pierwszeństwo ma bieżący brief i zatwierdzone E04.
- [ASSUMPTION] A1. Zakresy, materiały, serie i termin z sekcji założeń briefu pozwalają sprawdzić dobór usługi. Właściciel musi je potwierdzić i uzupełnić modele, zdjęcia, sześć przykładów oraz kontakt.
- [ASSUMPTION] A2. Statyczne odwzorowanie Container i SkipLink z packages/ui/src, kolejne linki i domyślne toczenie ułatwiają przejście ścieżki. Sprawdzić w obserwacji z inżynierem.
- [ASSUMPTION] A3. Numer TEST, opóźnienie i wybór wyniku pozwalają odtworzyć odpowiedzi bez poczty. Porównać później z integracją. Sprawdzane są metadane plików, bez odczytu treści.

## Mapa i wyniki kontroli

Chromium offline, Playwright 1.65.2 z istniejącej instalacji worktree c0a771b6, ustawienia Desktop Chrome oraz mobilne z dotykiem, bez webServer. Przejdź poniższe kroki dla 320 × 720 i 1440 × 960. Wszystkie wskazane wyniki zaobserwowano w obu widokach. Zrzuty mają nazwy evidence/{szerokość}-{stan}.png. Drzewa dostępności [320](evidence/320-snapshot.txt) i [1440](evidence/1440-snapshot.txt).

| Stan i działanie | Oczekiwany i zaobserwowany wynik | Reguła |
|---|---|---|
| 01 Tab, Enter, Tab, Enter | Widoczny fokus, pominięcie nawigacji, park | E01 A2 |
| 02 park → 03 realizacje, powrót, historia wstecz i dalej | Właściwe nagłówki, sześć kart z brakami | E02 E03 A1 |
| 04 przejście do zapytania, pusta wysyłka → invalid | Fokus na błędach, link przenosi do imienia | E04 F1–F4 |
| Wpisz fikcyjne imię, e-mail, opis 20 znaków, zaznacz zgodę i pilność | Zalecenie telefonu, dostępny formularz | E04 E05 |
| duzy, format, pusty, liczba | 4 000 001 B, TXT, 0 B i sześć plików blokują wysyłkę. Usuń błędne pliki, dane pozostają | E04 A3 |
| pending → 05 | PDF 4 000 000 B, blokada ponownej wysyłki, numer i jeden załącznik | E04 A3 |
| reset, stale, unknown | Powrót do usługi, stare #sukces oraz #xyz dają ekran odzyskiwania. Wróć i otwórz pusty formularz | A2 |
| Wypełnij ponownie bez pliku, rozwiń Test stanu wysyłki | failed pozwala ponowić, uncertain ostrzega o duplikacie, blocked nie podaje numeru, warning potwierdza przyjęcie mimo braku potwierdzenia pocztowego | E04 A3 |

Kontrola statyczna zaliczona. Odsyłacze lokalne, brak sieci i trwałego zapisu, tekst plików przez textContent. Brak poziomego przewijania w badanych stanach. Sesje zamknięte. Nie testowano aplikacji, serwera, poczty, rzeczywistej walidacji binarnej ani zgodności prawnej.
