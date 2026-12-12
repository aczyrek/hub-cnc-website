# E01 — fundament strony HUB-CNC

Status: approved
Utworzono: 2026-12-12
Dziennik: [wspólny zapis zadania](../runs/2026-12-12-e01-page-primitives.md)

Extends: .ai/specs/2026-12-12-product-brief.md
Extends: .ai/specs/2026-12-12-nextjs-monorepo.md
Extends: .ai/specs/2026-12-12-engineering-standards.md

## Pierwszy przekrój (#20)

Na prośbę użytkownika pierwsza faza obejmuje wspólny layout, nawigację, stopkę, metadane stron i LocalBusiness na home oraz jedną usługę „Toczenie CNC” pod /uslugi/toczenie-cnc/. Treść usługi pochodzi z walidowanego JSON w packages/content. Komponenty PageIntro, Section i tokeny motywu należą do packages/ui. Aplikacja składa je z danymi domenowymi. Do czasu potwierdzenia brakujących danych firmy pomijamy je w stopce i JSON-LD. Warunki publikacji pozostają w mocy.

Pozostała część E01, w tym polityka, sitemap, robots i rozróżnienie środowisk, pozostaje do realizacji.

## Cel i zakres

Na stronie głównej, w polityce prywatności i na 404 odwiedzający znajdzie kontakt oraz działające linki. Pierwszym dokumentem MDX będzie polityka. Pozostała oferta, realizacje, park maszynowy i formularz należą do kolejnych epików. [E04](2026-12-12-e04-inquiry.md) doda link do wyceny i rozszerzy politykę wraz z publikacją formularza.

## Architektura

Zachować istniejące SkipLink, SiteHeader, main i SiteFooter z CompanyContact. W root layout zostawić metadataBase. Obecne generateMetadata wyznacza canonical dla home, więc przenieść metadane do stron.

- `packages/content` (server-only) waliduje dane. `core` zachowuje seoSchema, buildMetadata, ROUTES i localizedPath. `app/src/app/**/page.tsx` wybiera rekord i przekazuje go widokowi. `app/src/views/PageTemplate.tsx` składa PageIntro z jednym h1, treść i opcjonalne sekcje wewnątrz istniejącego main. Bez kolejnego layoutu.
- `ui` udostępnia Container i Section z unikalnym id, h2 i children. `app` odpowiada za PageIntro, treść MDX, CompanyContact i odnośnik kontaktowy. Kompozycja przez propsy, bez dowolnego rejestru komponentów w danych.
- SiteHeader zawiera logo do home, listę opublikowanych celów i aria-current dla aktywnego adresu (mały klient tylko do odczytu ścieżki). Na 390 px linki zawijają się, kolejność tabulacji odpowiada DOM. SiteFooter dodaje link do polityki oraz NIP, gdy potwierdzony. Wszystkie etykiety przez t. Link e-mail pozostaje dostępny po dodaniu odnośnika E04.
- Polityka obejmuje administratora, cele i podstawy, odbiorców, okresy przechowywania, prawa, kontakt i faktyczne użycie cookies. Bez nieaktywnych procesów. Wraz z E04 uzupełnić o obsługę plików i poczty. Każda zmiana trackerów wymaga ponownej oceny.

## Dane i publikacja

[Interaktywny model](../data-model/2026-12-12-e01-page-primitives.html)

Page opisuje wynik odczytu dla pary klucz trasy i język. Home używa Company.tagline i Company.seo. Dokument ma własny tytuł i SEO. Dane firmy dla ramy strony pochodzą z getCompany(locale).

1. W `packages/content/data/static-page/pl/` umieścić privacy.json (key, locale, title, draft, seo) i privacy.mdx. W `@hub-cnc/content` odczytać parę po wspólnej nazwie z dozwolonego klucza trasy. Bez indeksu plików, rejestru źródeł i ścieżek z URL. Sprawdzić cały katalog przy buildzie, także szkice. Odrzucać brak pary, duplikaty, rozbieżności ścieżki z key lub locale i błędy ścisłego schematu Zod. Wymagać niepustego tytułu, logicznego draft i poprawnego seoSchema.
2. `getStaticPage(key, locale, includeDrafts)` zwraca metadane z tekstem MDX albo null przy braku dokumentu lub wykluczonym szkicu. Flaga domyślnie false, ustalana przez app podczas budowania. Dla wymaganej polityki null przerywa build. W app podczas SSG sprawdzić składnię przed kompilacją. Dopuścić wyłącznie akapity, h2–h3, listy i bezpieczne linki. Odrzucać JSX, ESM, wyrażenia, HTML i nieznane protokoły. Linki wewnętrzne rozwiązywać przez localizedPath. Błędy wskazują plik i pole lub pozycję.
3. `privacy` → `/polityka-prywatnosci/`. Root przechowuje metadataBase. Każda strona wywołuje buildMetadata z własnym seo, env.SITE_URL, localizedPath, nazwą firmy i pl_PL. `sitemap.ts` bierze publiczne indeksowalne strony z tego samego katalogu tras. `robots.ts` dopuszcza indeksowanie publikacji i wskazuje absolutny sitemap.xml.
4. Na home jeden LocalBusiness z trwałym @id na domenie firmy, name, url, telephone i PostalAddress z Company. Mapować godziny tylko dla rozpoznanych dni. Typ schema-dts i [bezpieczna serializacja JSON-LD](https://nextjs.org/docs/app/guides/json-ld) z zamianą znaku < na \u003c. Bez danych zastępczych w publikacji.

## Podgląd i produkcja

- W app/src/env.ts walidować APP_ENV (local, test, preview, production) i dodać nazwę do .env.example. Budować osobno dla każdego środowiska. W local, test i preview można wyświetlić oznaczone szkice, w tym roboczą politykę. Walidacja obowiązuje wszędzie.
- Hosting ogranicza cały preview, łącznie z plikami, do właściciela i zespołu projektowego. Ustawić noindex i oznaczyć wersję demonstracyjną. Materiały poufne zastąpić przykładami. [E04](2026-12-12-e04-inquiry.md) symuluje wysyłkę.
- Produkcja pomija opcjonalne szkice i wymaga zatwierdzonej polityki. Parametry URL nie mogą włączać szkiców.

## Kryteria akceptacji

- P1–P2. Na home, polityce i 404 bez JS można otworzyć home, politykę, tel i mailto. Stopka pokazuje też adres i godziny firmy.
- P3. W produkcji zatwierdzona polityka jest czytelna bez JS i nie uruchamia śledzenia.
- P4. W produkcji home i polityka mają różne tytuły oraz własne canonical i og:url. Tylko home zawiera LocalBusiness. Mapa wskazana przez robots.txt zawiera każdy publiczny indeksowalny URL raz, pomija szkice i 404.
- P5. Brak lub pusta treść polityki, błędne SEO i niedozwolona składnia przerywają każdy build z diagnozą. Ten sam poprawny szkic polityki ma być oznaczony w preview i zatrzymać build produkcyjny. Sprawdzić odmowę dostępu anonimowego do podglądu i jego plików.
- P6. Nieznany URL zwraca HTTP 404 z nawigacją i kontaktem.

## Plan i weryfikacja

1. W osobnym commicie utrwalić aktualną nawigację, kontakt, 404 i metadane home w pages.spec.ts. Uruchomić na niezmienionej aplikacji.
2. Dodać odczyt dokumentu, walidację i testy P5, duplikatów oraz niezgodności klucza i języka.
3. Włączyć PageTemplate na home i privacy, wydzielić metadane, zmienić nagłówek i stopkę. Zaktualizować test z kroku 1. Sprawdzić P1–P3, P6, osobne canonical, klawiaturę, brak trackerów i axe na obu rozmiarach.
4. Dodać JSON-LD, sitemap i robots. Test P4 parsuje wynik, porównuje dane stopki, wyklucza szkice i próbuje nazwy z zamknięciem script. Uruchomić pnpm verify. Osobno sprawdzić konfigurację podglądu i wydania.

## Warunki publikacji

Przed publikacją właściciel potwierdza domenę HTTPS, dane firmy (adres z briefu Krasne 961A, 36-007 Krasne), treść polityki i status cookies. Test wydania blokuje localhost, example.com i dane prototypowe. Przy błędzie pozostaje ostatni poprawny build. Po E04 nie wycofywać polityki osobno od formularza. Zmiana URL wymaga przekierowania i aktualizacji sitemap.
