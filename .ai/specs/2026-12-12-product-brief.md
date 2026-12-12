# Brief produktowy: strona HUB-CNC

Status: approved
Utworzono: 2026-12-12
Dziennik: .ai/runs/2026-12-12-product-brief.md

## Produkt w jednym zdaniu

Strona HUB-CNC to wizytówka zakładu tokarskiego i CNC z Krasnego koło Rzeszowa, która w kilka minut przekonuje inżyniera z firmy produkcyjnej lub działu utrzymania ruchu w dowolnym miejscu Polski, że warto wysłać tu rysunek, i pozwala mu to zrobić jednym formularzem.

## Kontekst i problem

- Firma: HUB-CNC, Krasne 961A, 36-007 Krasne (pow. rzeszowski). Usługi tokarskie i obróbka CNC, klienci z całej Polski.
- Dziś jedyną obecnością w sieci jest profil w Oferteo bez opisu, kontaktu i realizacji. Klient, który trafi na firmę, nie ma powodu jej zaufać ani sposobu, żeby łatwo wysłać zapytanie.
- Cel biznesowy: **więcej zapytań ofertowych z dokumentacją części** od dwóch grup:
  - **firmy produkcyjne** (zaopatrzenie, technolog, konstruktor): części seryjne i krótkie serie, liczy się powtarzalność, termin, cena, dokumentacja jakości;
  - **utrzymanie ruchu** (UR, mechanik, kierownik UR): pilne części zamienne, często jednostkowe, czasem bez rysunku (wzór, zużyta część, zdjęcie), liczy się czas reakcji.

## Analiza konkurencji (Podkarpacie)

**Stan: niewykonana.** W tej sesji agent nie miał dostępu do internetu (WebSearch i WebFetch zablokowane w trybie headless cezar). Nazw ani treści stron konkurentów nie wpisano z pamięci, żeby nie podawać niesprawdzonych faktów. Analizę trzeba wykonać w sesji z dostępem do sieci według poniższej ramy i wpisać wyniki w tę sekcję przed akceptacją briefu.

### Jak wybrać trzy strony

Jedna z każdej kategorii, żeby porównanie było użyteczne:
1. **Bezpośredni konkurent:** mały lub średni zakład tokarski/CNC z okolic Rzeszowa (Rzeszów, Krasne, Łańcut, Strzyżów, Głogów Młp.), który przyjmuje zlecenia z rysunku.
2. **Większy gracz z regionu:** firma z Doliny Lotniczej (Rzeszów, Mielec), która sprzedaje obróbkę firmom produkcyjnym i pokazuje certyfikaty (np. ISO 9001, AS9100).
3. **Konkurent dla UR:** zakład, który akcentuje szybkie dorabianie części zamiennych i regenerację (Dębica, Krosno, Jasło, Stalowa Wola, Przemyśl).

Źródła do wyszukania: Google z frazami „usługi tokarskie Rzeszów”, „toczenie CNC Podkarpacie”, „dorabianie części maszyn Rzeszów”, profile tych firm w Oferteo i Mapach Google (opinie).

### Arkusz oceny (dla każdej strony)

| Kryterium | Co sprawdzić |
|---|---|
| Pierwszy ekran | Czy w 5 sekund wiadomo: co robią, dla kogo, gdzie, jak wysłać zapytanie |
| Oferta | Toczenie/frezowanie, zakresy wymiarów (Ø, długość), materiały, tolerancje, wielkość serii |
| Park maszynowy | Lista maszyn z parametrami czy ogólnik „nowoczesny park” |
| Dowody zaufania | Realizacje ze zdjęciami, branże klientów, certyfikaty, lata na rynku, opinie Google, zdjęcia hali i ludzi |
| Zapytanie ofertowe | Formularz z załącznikiem? Jakie formaty (PDF, STEP, DXF)? Ile pól? Obietnica czasu odpowiedzi? |
| Kontakt | Telefon klikalny na komórce, e-mail, mapa, godziny, osoba kontaktowa |
| Technika | Mobile, szybkość (PageSpeed), HTTPS, polityka prywatności, aktualność (data ostatniej realizacji/wpisu) |
| SEO lokalne | Tytuły stron, frazy lokalne, profil Google Business, osobne podstrony usług |

### Hipotezy do potwierdzenia analizą

Typowe strony małych zakładów CNC w regionie (do weryfikacji, nie fakty):
- mają ogólne „nowoczesny park maszynowy, wysoka jakość”, bez parametrów i zdjęć realnych części;
- nie mają formularza z załącznikiem albo tylko adres e-mail;
- nie mówią, ile trwa wycena;
- nie mają osobnej ścieżki dla utrzymania ruchu (pilne, jednostkowe, z wzoru);
- są słabe na telefonie i nieaktualne.

### Gdzie HUB-CNC może się wyróżnić (do potwierdzenia)

1. **Konkret zamiast ogólników:** zakres obróbki w liczbach (max Ø, długość, materiały, tolerancje, serie od–do) i lista maszyn.
2. **Zapytanie w 2 minuty z rysunkiem:** formularz z załącznikiem (PDF, STEP, DXF, zdjęcie), mało pól, jasna obietnica „wycena w X dni roboczych”.
3. **Ścieżka „pilna część dla UR”:** osobny komunikat i pole „pilne / mam tylko wzór lub zdjęcie”, numer telefonu na pierwszym ekranie na komórce.
4. **Realne realizacje:** zdjęcia części (za zgodą klienta albo zanonimizowane), branża, materiał, seria, czas wykonania.
5. **Cała Polska:** jasna informacja o wysyłce kurierem i pracy zdalnej na rysunku, bo lokalizacja w Krasnem nie jest barierą.

## Kryteria sukcesu

Mierzone po 3 miesiącach od publikacji (wartości bazowe i docelowe ustala właściciel, patrz pytania):
- **Główny cel po 3 miesiącach od publikacji** to co najmniej 10 zapytań z dokumentacją miesięcznie przez formularz. Oferteo służy wyłącznie do porównania.
- Udział zapytań z dokumentacją wśród wszystkich zapytań z formularza ≥ 60%.
- Udział zapytań „trafionych” (w zakresie możliwości firmy) ≥ 70%, oceniany przez właściciela.
- Strona w top 10 Google dla 3 ustalonych fraz lokalnych (np. „usługi tokarskie Rzeszów”) i widoczna w Mapach Google po nazwie firmy.
- Jakość techniczna (warunek konieczny, sprawdzany w CI): formularz działa z JS i bez JS, na desktopie i 390×844; axe bez błędów; Lighthouse ≥ 90 we wszystkich kategoriach na mobile.

Właściciel sprawdza skrzynkę według numerów zapytań z formularza. Rysunek techniczny, model CAD lub zdjęcie części kwalifikują zapytanie także po dosłaniu e-mailem. Liczymy je raz, niezależnie od liczby plików i odpowiedzi. Trafność oceniamy osobno. Bez analityki z cookies. Pytanie „Skąd o nas wiesz?” pozostaje opcjonalne.

## Zakres MVP

Strony (statyczne, po polsku):
1. **Strona główna:** co robimy, dla kogo (produkcja i UR), zakres w liczbach, 3–6 realizacji, CTA „Wyślij rysunek do wyceny” i telefon.
2. **Oferta:** toczenie CNC, frezowanie CNC (jeśli firma frezuje), dorabianie części zamiennych dla UR; każda usługa z zakresem i materiałami.
3. **Park maszynowy:** lista maszyn z parametrami i zdjęciami.
4. **Realizacje:** lista realizacji (zdjęcie, materiał, branża, seria). Minimum 3 na start.
5. **O firmie / kontakt:** adres Krasne 961A, mapa (statyczny obraz lub link, bez osadzonych skryptów śledzących), telefon, e-mail, godziny, NIP, wysyłka na całą Polskę.
6. **Formularz zapytania ofertowego** (osobna strona i link z każdej strony): imię, firma, e-mail, telefon (opcjonalnie), opis, ilość sztuk, termin, przełącznik „pilne (utrzymanie ruchu)”, **załączniki** (PDF, STEP/STP, IGES, DXF, DWG, STL, JPG, PNG), zgoda RODO, potwierdzenie e-mailem dla klienta.
7. **Polityka prywatności**, strona 404.
8. **SEO lokalne:** metadane, JSON-LD `LocalBusiness`, sitemap, robots, instrukcja założenia profilu Google Business (profil zakłada właściciel).

Decyzja wynikająca z celu biznesowego: **załączniki są w MVP** (rozstrzyga otwarte pytanie 3 ze [standardów](2026-12-12-engineering-standards.md#otwarte-pytania)), bo bez nich strona nie realizuje głównego celu.

## Na później

- Certyfikaty jako osobna domena treści (gdy firma je ma).
- Wersja angielska (i18n jest przygotowane w `core`) i ewentualnie niemiecka, dla klientów z zagranicy.
- Osobne strony docelowe pod frazy lokalne i branże (np. „toczenie dla rolnictwa”, „części dla UR w Rzeszowie”).
- Upload dużych plików przez podpisany URL do storage'u (gdy limity e-maila lub hostingu nie wystarczą).
- Opinie klientów i loga klientów (za zgodą).
- Blog / poradnik („jak przygotować rysunek do wyceny”), FAQ.
- Analityka bez cookies, gdy właściciel będzie chciał mierzyć ruch, a nie tylko zapytania.
- Panel do edycji treści (CMS), jeśli właściciel ma sam dodawać realizacje.

## Czego nie budujemy (jawnie)

- Kalkulatora ceny online ani automatycznej wyceny z pliku CAD.
- Podglądu 3D plików STEP/STL w przeglądarce.
- Sklepu, koszyka, płatności, kont klientów i logowania.
- Panelu klienta ze statusem zlecenia ani integracji z ERP/CRM.
- Czatu na żywo, chatbota, newslettera.
- Przechowywania plików klientów na serwerze lub w storage'u w MVP (pliki idą tylko w e-mailu).
- Skryptów śledzących, pikseli reklamowych i banera cookies.
- Własnego CMS i panelu administracyjnego w MVP (treści w repozytorium).
- Integracji z Oferteo (profil zostaje, ale prowadzi do strony).

## Niejasności i sprzeczności

1. **Zakres usług.** Zadanie mówi o „usługach tokarskich i obróbce CNC”, a `README.md`, dane w `packages/content/data/company/pl.json` i tagline mówią o „frezowaniu i toczeniu” oraz częściach „z tworzyw sztucznych”. Nie wiemy, czy firma frezuje i jakie materiały obrabia.
2. **Certyfikaty.** `README.md` i plan faz zakładają domenę „certyfikaty”, ale brief nic o nich nie mówi. Jeśli firma nie ma ISO, ta sekcja nie powinna powstać w MVP.
3. **Dane firmy.** W repo są dane tymczasowe (Warszawa, `example.com`). Adres jest znany (Krasne 961A), brakuje telefonu, e-maila, NIP, nazwy prawnej i godzin.
4. **Rysunek a utrzymanie ruchu.** Cel to zapytania z rysunkiem, ale UR często ma tylko zużytą część lub zdjęcie. Czy takie zapytania są pożądane (zdjęcie jako załącznik, dorabianie z wzoru), czy firma chce tylko zleceń z dokumentacją?
5. **„Cała Polska” a SEO lokalne.** Strona ma przyciągać klientów z całego kraju, a najłatwiej wygrać frazy lokalne. Trzeba ustalić, które jest priorytetem.
6. **Załączniki a hosting.** Limit prototypu określa [§7 standardów](2026-12-12-engineering-standards.md). Przed publikacją potwierdzić, że hosting i poczta obsłużą pełne zgłoszenie bez dodatkowego magazynu plików.
7. **Realizacje.** Części często są objęte poufnością klienta (NDA). Nie wiadomo, czy firma ma zdjęcia, które może pokazać.

## Ryzyka

| Ryzyko | Skutek | Ograniczenie |
|---|---|---|
| Brak treści od właściciela (zdjęcia, maszyny, realizacje) | Strona z ogólnikami, nie lepsza od konkurencji | Lista treści do dostarczenia przed fazą 2; MVP może ruszyć z 3 realizacjami |
| Limit rozmiaru plików na hostingu lub w e-mailu | Klient nie wyśle rysunku, cel biznesowy nie działa | Zmierzyć limity przed fazą 3; jasny komunikat o limicie i alternatywa „wyślij na e-mail” |
| Spam i złośliwe pliki w formularzu | Utrata czasu, ryzyko bezpieczeństwa | Honeypot, rate limit, whitelist rozszerzeń, sprawdzanie sygnatur (już w standardach) |
| E-maile z zapytaniami w spamie u właściciela | Zapytania giną | Domena z SPF/DKIM/DMARC, test dostarczalności, kopia potwierdzenia u klienta |
| Brak czasu odpowiedzi po stronie firmy | Strona obiecuje wycenę w X dni, firma nie odpowiada, zaufanie spada | Właściciel ustala realny czas odpowiedzi; obietnica na stronie tylko taka, jaką firma dotrzyma |
| Poufność rysunków klientów | Utrata zaufania, problem prawny | Informacja o poufności przy formularzu, pliki nie są przechowywane na serwerze, RODO |
| Brak profilu Google Business | Słaba widoczność lokalna mimo dobrej strony | Właściciel zakłada i weryfikuje profil równolegle z budową strony |
| Analiza konkurencji niewykonana | Wyróżniki mogą być nietrafione | Wykonać analizę według ramy przed akceptacją briefu |

## Pytania do właściciela

**Firma i oferta**
1. Czy firma frezuje, czy tylko toczy? Jakie maszyny (producent, model, sterowanie, max Ø i długość toczenia, pole robocze frezarki, oś C/narzędzia napędzane)?
2. Jakie materiały obrabia (stal, nierdzewka, aluminium, mosiądz, tworzywa) i z jakimi tolerancjami?
3. Jakie serie są opłacalne (od 1 szt.? do ilu?) i czy firma przyjmuje pilne zlecenia jednostkowe dla UR?
4. Czy firma dorabia części z wzoru lub zdjęcia, bez rysunku? Czy robi regenerację?
5. Czy firma ma certyfikaty (ISO 9001 itp.) lub raporty pomiarowe dla klientów?
6. Czy oferuje obróbkę dodatkową (hartowanie, cynkowanie, anodowanie) przez kooperantów?

**Klienci i sprzedaż**
7. Kim są dzisiejsi najlepsi klienci (branże, wielkość, region)? Których chce mieć więcej?
8. Ile zapytań miesięcznie przychodzi dziś (Oferteo, telefon, polecenia) i ile z nich kończy się zleceniem? To baza dla kryteriów sukcesu.
9. W jakim czasie firma realnie odpowiada na zapytanie z wyceną?
10. Czy wysyła części kurierem na całą Polskę i kto płaci za transport?

**Treści**
11. Czy są zdjęcia hali, maszyn, ludzi i gotowych części, które można pokazać (zgoda klientów, NDA)?
12. Czy są klienci, którzy zgodzą się na opinię lub pokazanie logo?
13. Od kiedy firma działa? Pełna nazwa prawna, NIP, REGON?

**Kontakt i technika**
14. Na jaki adres mają trafiać zapytania, jaki numer telefonu pokazać i w jakich godzinach ktoś odbiera?
15. Czy firma ma już domenę i skrzynkę e-mail w tej domenie? Kto nimi zarządza?
16. Jakie pliki klienci wysyłają najczęściej i jak duże (PDF, STEP, DXF, DWG)? Czy wystarczy limit ok. 10–20 MB na zapytanie?
17. Czy firma ma profil Google Business? Czy profil w Oferteo ma zostać?
18. Czy właściciel chce sam dodawać realizacje, czy wystarczy, że prześle je do wprowadzenia?
19. Czy potrzebna jest wersja angielska w MVP (klienci zagraniczni)?

## Założenia prototypu (2026-12-12)

Użytkownik zdecydował, że prototyp powstaje na wiarygodnych, typowych dla branży danych, zanim właściciel odpowie na pytania. **To są założenia, a nie fakty o firmie**, i przed publikacją trzeba je potwierdzić. Prawdziwy jest tylko adres Krasne 961A, 36-007 Krasne. Telefon, e-mail, NIP i domena zostają placeholderami, żeby nie wymyślać danych, które mogą należeć do kogoś innego. [Prywatny podgląd E01](2026-12-12-e01-page-primitives.md#podgląd-i-produkcja) pokazuje oznaczone szkice i symuluje wysyłkę.

- Profil: toczenie jako specjalność, frezowanie 3-osiowe jako uzupełnienie; tokarki CNC do Ø 350 mm i długości 800 mm, oś C; centrum frezarskie 800 × 500 × 500 mm.
- Materiały: stale (C45, 42CrMo4, 1.4301), aluminium, mosiądz, brąz, POM/PA6. Tolerancje IT7–IT8, ±0,02 mm, Ra 1,6.
- Serie 1–5000 szt. (optimum 10–500). Wycena do 2 dni roboczych, przy pilnych zleceniach UR zalecamy telefon i umożliwiamy wysłanie formularza. Dorabianie z wzoru i zdjęcia: tak.
- Brak ISO, więc sekcja „Certyfikaty” nie wchodzi do MVP; na życzenie protokół pomiarowy i atest 3.1.
- Wartość bazowa: ok. 15 zapytań miesięcznie ze wszystkich kanałów.
- Limit plików w prototypie ok. 4 MB łącznie (limit funkcji na Vercelu do potwierdzenia). Większe pliki klient dosyła w odpowiedzi na potwierdzenie.
- SEO lokalne (Rzeszów, Podkarpacie) i komunikat o wysyłce na całą Polskę. Zapytania UR bez rysunku są pożądane.
- 6 przykładowych realizacji bez nazw klientów (branża, materiał, seria, czas) i zdjęcia-placeholdery.
- Analiza konkurencji: tylko archetypy (mały zakład, firma z Doliny Lotniczej, zakład dla UR) jako hipotezy; prawdziwe strony nadal do sprawdzenia.

## Kryteria akceptacji briefu

- [ ] Analiza trzech stron konkurencji uzupełniona według ramy (sekcja „Analiza konkurencji”).
- [ ] Właściciel odpowiedział na pytania 1–4, 8, 9, 11, 14–16 (blokujące MVP).
- [x] Zakres MVP i lista „czego nie budujemy” zaakceptowane przez użytkownika (2026-12-12, razem z założeniami prototypu).
- [ ] Niejasności 1–7 rozstrzygnięte i przeniesione do specyfikacji faz 2–3.
