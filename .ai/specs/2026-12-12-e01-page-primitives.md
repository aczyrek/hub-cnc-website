# E01 — fundament strony HUB-CNC

Status: draft
Utworzono: 2026-12-12
Dziennik: [wspólny zapis zadania](../runs/2026-12-12-e01-page-primitives.md)

Extends: .ai/specs/2026-12-12-product-brief.md
Extends: .ai/specs/2026-12-12-nextjs-monorepo.md
Extends: .ai/specs/2026-12-12-engineering-standards.md

## 📝 TLDR

Kupiec odwiedzający dowolną stronę HUB-CNC powinien móc znaleźć firmę, zadzwonić i sprawdzić zasady prywatności. Dziś działa tylko strona główna. E01 rozszerzy istniejący layout o nawigację, politykę prywatności i publikację danych dla wyszukiwarek. Pierwszą stroną z nowego szablonu będzie polityka prywatności.

## 📝 Problem Statement i weryfikacja epików

Źródłem historii jest [brief MVP](2026-12-12-product-brief.md#zakres-mvp) oraz podział właściciela na E01–E05, bez domniemanego numeru GitHub. Próba dodania drugiej strony z obecnym layoutem bez własnych metadanych odziedziczyłaby canonical strony głównej.

| Epik | Co potwierdza brief i co wymaga doprecyzowania | Typ strony i potrzebne sekcje |
| --- | --- | --- |
| E01 Fundament | Lokalny biznes, prywatność, 404 i indeksowanie. Cookies opisujemy zgodnie z faktycznym użyciem. Bez trackerów i banera. | Wspólna rama, dokument statyczny, nagłówek, treść, kontakt, stopka |
| E02 Oferta | Strona główna z 3–6 przykładami, toczenie i dorabianie dla UR. Frezowanie, tolerancje i serie do potwierdzenia. „Usługi tokarskie” traktujemy jako nazwę toczenia do czasu wykazania różnicy. | Strona główna i oferta usług, wprowadzenie, materiały, parametry, karty realizacji, wezwanie do wyceny |
| E03 Wiarygodność | Lista maszyn, min. 3 realizacje dopuszczone do publikacji, o firmie. Certyfikaty brief odkłada poza MVP. | Katalog maszyn, galeria realizacji i dokument, zdjęcie z opisem, parametry, branża, materiał, seria |
| [E04 Zapytanie](2026-12-12-e04-inquiry.md) | PDF, STEP i DXF to część listy. Brief obejmuje zdjęcia, inne CAD, pilność UR i potwierdzenie dla klienta. | Strona formularza, pola, pliki, zgoda, wynik i kontakt alternatywny |
| E05 Kontakt | Wspólna informacja o firmie i kontakcie w briefie. E03 odpowiada za opis, E05 za dojazd, godziny, NIP i wysyłkę krajową. | Widok kontaktu, dane firmy, statyczna mapa lub link, godziny |

E01 dostarcza elementy używane na istniejącej stronie i w polityce. Pozostałe typy sprawdzamy na danych testowych bez tworzenia tras, pustych katalogów ani obietnic usług. Instrukcja profilu Google Business pozostaje zadaniem publikacyjnym właściciela.

## 📝 Prior spec drift

[Monorepo, fazy 2–4](2026-12-12-nextjs-monorepo.md) planuje MDX, JSON-LD i kolejne domeny. `packages/core/src/i18n/routes.ts` rejestruje tylko home, `packages/content/src/company/queries.ts` ładuje JSON. W `packages/app/src/app/layout.tsx` już istnieją SkipLink, SiteHeader, main i SiteFooter z CompanyContact. `generateMetadata` używa ścieżki home. Zachowujemy te elementy i wydzielamy metadane per strona.

## 📝 Historie użytkowników

| ID | Kto | Sytuacja | Chce | Widzi | System | Dalej |
| --- | --- | --- | --- | --- | --- | --- |
| P1 | Kupiec | Otwiera link na telefonie | Wrócić do oferty głównej | Nazwę firmy i dostępne cele | Pokazuje tylko działające linki i bieżący cel | Wraca na główną |
| P2 | Pracownik UR | Potrzebuje szybkiego kontaktu | Zadzwonić w godzinach pracy | Telefon, adres i godziny w stopce | Korzysta z jednego rekordu firmy i tworzy tel/mailto | Otwiera dialer lub pocztę |
| P3 | Klient | Przed ujawnieniem danych | Poznać zasady prywatności i cookies | Dokument i kontakt administratora | Renderuje zatwierdzoną treść bez śledzenia | Kontaktuje się lub rezygnuje |
| P4 | Osoba szukająca dostawcy | Otwiera udostępniony adres | Rozpoznać właściwą stronę i firmę | Tytuł właściwy dla strony i zgodne dane | Publikuje canonical, OG, dane lokalne i mapę adresów | Sprawdza lokalizację w stopce |
| P5 | Redaktor | Aktualizuje dokument | Wykryć pomyłkę przed publikacją | Podgląd albo nazwę pliku i błędne pole | Sprawdza cały zbiór w buildzie | Poprawia źródło i ponawia build |
| P6 | Odwiedzający | Trafia pod stary URL | Znaleźć drogę powrotu | 404 z nawigacją i kontaktem | Zwraca HTTP 404 poza sitemap | Wraca na główną |

## 📝 Architecture i UI/UX

Wzorem [kolekcji Astro](https://docs.astro.build/en/guides/content-collections/) rozdzielamy odczyt i walidację kolekcji. Z [MDX w Next.js](https://nextjs.org/docs/app/guides/mdx) bierzemy kompilację lokalnych źródeł w app. Nie dodajemy CMS, edytora bloków ani zależności React w content.

- `packages/content` (server-only) waliduje dane. `core` zachowuje seoSchema, buildMetadata, ROUTES i localizedPath. `app/src/app/**/page.tsx` wybiera rekord i przekazuje go widokowi. `app/src/views/PageTemplate.tsx` składa PageIntro z jednym h1, treść i opcjonalne sekcje wewnątrz istniejącego main. Bez kolejnego layoutu.
- `ui` udostępnia Container i Section z unikalnym id, h2 i children. `app` odpowiada za PageIntro, treść MDX, CompanyContact i odnośnik kontaktowy. Parametry jako dl z parami etykieta–wartość i karty jako lista z obrazem, alt i tytułem powstaną przy pierwszym użyciu w E02/E03. Kompozycja przez propsy, bez dowolnego rejestru komponentów w danych.
- SiteHeader zawiera logo do home, listę opublikowanych celów i aria-current dla aktywnego adresu (mały klient tylko do odczytu ścieżki). Na 390 px linki zawijają się, kolejność tabulacji odpowiada DOM. SiteFooter dodaje link do polityki oraz NIP, gdy potwierdzony. Wszystkie etykiety przez t. Link e-mail pozostaje dostępny po dodaniu odnośnika E04.
- Polityka obejmuje administratora, cele i podstawy, odbiorców, okresy przechowywania, prawa, kontakt i faktyczne użycie cookies. Bez nieaktywnych procesów. Przed E04 uzupełnić o obsługę plików i poczty. Każda zmiana trackerów wymaga ponownej oceny.

## 📝 Data Model

[Interaktywny model](../data-model/2026-12-12-e01-page-primitives.html)

```mermaid
flowchart LR
    classDef newEntity fill:#2f6feb,color:#fff,stroke:#1b4fb0
    classDef existingEntity fill:#e5e7eb,color:#111,stroke:#9ca3af
    entity_1["Page · key, locale, title, draft"]:::newEntity
    entity_2["Seo · title, description"]:::existingEntity
    entity_3["Document · bodyKey"]:::newEntity
    entity_4["Company · name, address, phone"]:::existingEntity
    entity_1 -->|1-1| entity_2
    entity_1 -->|1-0..1| entity_3
    entity_1 -->|n-1| entity_4
```

Page to model odczytu. Klucz trasy i język identyfikują stronę, tytuł jest niepusty, draft jest logiczny. Strona główna korzysta z Company.tagline i Company.seo, dokument ma własne SEO i lokalny moduł MDX. Company dobieramy po języku do ramy każdej strony. Bez migracji danych firmy.

| Przykład kontraktu dla kolejnego epiku | Dane JSON | Treść dłuższa |
| --- | --- | --- |
| offer | id, nazwa, materiały, zakres, opcjonalne tolerancje z jednostką i przedział serii | Opis usługi MDX |
| machine-park | id, model, zdjęcie z alt, lista parametrów z jednostkami | Opcjonalny opis |
| case-study | id, branża, materiał, seria, zdjęcie z alt, dopuszczenie do publikacji | Opcjonalny opis bez danych klienta |

To rekordy list. Dopiero osobna trasa wymaga Page i własnego SEO. Klucz rekordu jest unikalny w obrębie konceptu i języka. Nie publikujemy realizacji bez dopuszczenia.

## 📝 API Contracts

1. `content/data/static-page/pl/privacy.json` zawiera key, locale, title, draft, seo i bodyKey. Obok leży privacy.mdx bez powtórzonych metadanych. `getStaticPage(key, locale)` zwraca zwalidowane dane lub null dla szkicu lub braku. `listStaticPages(locale)` zwraca publiczne rekordy posortowane po key. Brak wymaganego privacy zatrzymuje build.
2. `content/src/static-page/queries.ts` porównuje pliki z jawnym indeksem, stosuje ścisły schemat Zod również dla szkiców i wymaga zgodności ścieżki, języka oraz klucza. Loader MDX w content sprawdza lokalny plik i zwraca klucz. `app` mapuje go na wpis rejestru z `@hub-cnc/content`. Eksport główny udostępnia rejestr źródeł jako tekst odczytany przez node:fs, a adapter w app kompiluje wybrane źródło w SSG. Żadnej ścieżki z URL, zdalnego MDX ani kodu redaktora. Ograniczyć składnię przed kompilacją do akapitów, h2–h3, list i bezpiecznych odnośników. Odrzucić JSX, ESM, wyrażenia, surowy HTML i nieznane protokoły. Odnośniki wewnętrzne rozwiązywać przez localizedPath.
3. `privacy` → `/polityka-prywatnosci/`. Root przechowuje metadataBase. Każda strona wywołuje buildMetadata z własnym seo, env.SITE_URL, localizedPath, nazwą firmy i pl_PL. `sitemap.ts` bierze publiczne indeksowalne strony z tego samego katalogu tras. `robots.ts` dopuszcza indeksowanie publikacji i wskazuje absolutny sitemap.xml. Podgląd ma noindex i wyłączone indeksowanie, dostęp do materiałów prywatnych zabezpiecza hosting.
4. Na home jeden LocalBusiness z trwałym @id na domenie firmy, name, url, telephone i PostalAddress z Company. Mapować godziny tylko dla rozpoznanych dni. Typ schema-dts i [bezpieczna serializacja JSON-LD](https://nextjs.org/docs/app/guides/json-ld) z zamianą znaku < na \u003c. Bez danych zastępczych w publikacji.

## 📝 Delta

### Capability: site-foundation

#### MODIFIED Requirement: Wspólny nagłówek i stopka
System MUST udostępniać działającą nawigację i kontakt na każdej stronie.
##### Scenario: P1, P2, P6
- WHEN użytkownik otwiera home, politykę lub nieznany adres
- THEN może wrócić na główną, otworzyć politykę i zadzwonić również bez JS, a nieznany adres zachowuje 404.

Frozen by: `packages/app/e2e/pages.spec.ts`

#### MODIFIED Requirement: Metadane strony głównej
System MUST wyznaczać metadane dla bieżącej strony.
##### Scenario: P4
- WHEN robot pobiera home i politykę
- THEN oba adresy mają różne tytuły i własne canonical oraz og:url, a tylko home zawiera LocalBusiness.

Frozen by: `packages/app/e2e/pages.spec.ts`

#### ADDED Requirement: Publikacja dokumentu
System MUST publikować wyłącznie poprawny dokument prywatności.
##### Scenario: P3, P5
- WHEN brakuje treści lub zawiera niedozwoloną składnię
- THEN build wskazuje plik, a po poprawie polityka jest czytelna bez JS i nie uruchamia śledzenia.

#### ADDED Requirement: Odkrywanie stron
System MUST ogłaszać indeksowalne adresy produkcji.
##### Scenario: P4
- WHEN robot otwiera robots.txt i wskazaną mapę
- THEN znajduje po jednym kanonicznym URL publicznych stron bez szkiców i 404.

## 📝 Ryzyka i wycofanie

Przed publikacją właściciel potwierdza domenę HTTPS, dane firmy (adres z briefu Krasne 961A, 36-007 Krasne), treść polityki i status cookies. Test wydania blokuje localhost, example.com i dane prototypowe. Przy błędzie pozostaje ostatni poprawny build. Po E04 nie wycofywać polityki osobno od formularza. Zmiana URL wymaga przekierowania i aktualizacji sitemap.

## 📋 Phasing

Faza 1 udostępnia ramę i dokument. Faza 2 publikuje spójny opis witryny dla wyszukiwarek.

## 📋 Implementation Plan

### Faza 1 — strony
1. W osobnym commicie utrwalić aktualną nawigację, kontakt, 404 i metadane home w pages.spec.ts. Uruchomić na niezmienionej aplikacji.
2. Dodać loadery, adapter i testy poprawnego dokumentu, duplikatu, błędnego SEO, szkicu, braku pliku i niedozwolonego MDX. Sprawdzić kompozycję na trzech przykładach testowych bez wdrażania schematów, loaderów ani tras E02 i E03.
3. Włączyć PageTemplate na home i privacy, wydzielić metadane, zmienić nagłówek i stopkę. Zaktualizować test z kroku 1. Sprawdzić P1–P3, P6, osobne canonical, klawiaturę, brak trackerów i axe na obu rozmiarach.

### Faza 2 — widoczność
4. Dodać JSON-LD, sitemap i robots. Test P4 parsuje wynik, porównuje dane stopki, wyklucza szkice i próbuje nazwy z zamknięciem script. Sprawdzić podgląd oraz produkcję przez pnpm verify.
5. Archive the Delta — w PR implementacji przenieść wymagania i scenariusze do `.ai/specs/capabilities/site-foundation.md` ze źródłem i sprawdzić zgodność z testami.
