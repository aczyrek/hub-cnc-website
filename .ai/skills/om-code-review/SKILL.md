---
name: om-code-review
description: Repo-local extension of the shared `om-code-review` skill (open-mercato/skills) for hub-cnc-website, the HUB-CNC company website. Adds company-site review rules (unique SEO metadata, heading hierarchy, schema.org LocalBusiness, next/image, design tokens only, content only from content files, inquiry form validation and personal data) on top of the shared workflow.
---

# Code Review: rozszerzenie dla hub-cnc-website

Ten plik rozszerza wspólny skill `om-code-review` z [open-mercato/skills](https://github.com/open-mercato/skills) (instalowany w `.agents/skills/om-code-review/SKILL.md`). Wykonaj **cały przepływ wspólnego skilla bez zmian**: wczytanie konfiguracji, bramkę walidacji, listy kontrolne, bramkę zmian łamiących zgodność, format raportu i werdykt. Poniższe reguły są **dodatkowe**: niczego we wspólnym przepływie nie zastępują ani nie wyłączają. Zasady bezpieczeństwa wspólnego skilla mają pierwszeństwo.

Ważność ustalenia podajesz w skali wspólnego skilla (**blocker / major / minor / nit**), a werdykt wyznaczasz mechanicznie, tak jak opisuje to wspólny skill.

## Kontekst projektu

- Zasady repozytorium są w `AGENTS.md`. Stack, pakiety i granice opisują [specyfikacja monorepo](../../specs/2026-12-12-nextjs-monorepo.md) i [standardy inżynieryjne](../../specs/2026-12-12-engineering-standards.md). Gdy się różnią, pierwszeństwo ma specyfikacja monorepo.
- Wnioski z `.ai/lessons.md` traktuj jak reguły przeglądu. Otwieraj tylko te szczegółowe opisy z `.ai/lessons/`, które dotyczą zmienionego obszaru.
- Sprawdź aktywne specyfikacje w `.ai/specs/` dotyczące zmienionych plików. Rozbieżność ze specyfikacją zgłoś jako ustalenie.
- Bramka walidacji to `pnpm verify` (albo `corepack pnpm verify`, gdy `pnpm` nie jest w `PATH`). Jeśli konfiguracja wspólnego skilla nie podaje własnych poleceń, użyj tego.

## Reguły strony firmowej

Każdą regułę sprawdź dla każdego zmienionego pliku, którego dotyczy. Ustalenie zawiera plik, linię, uzasadnienie i konkretną poprawkę, tak jak wymaga wspólny skill.

### 1. Metadane SEO: unikalny `title` i `meta description` (major)

- Każda trasa (`packages/app/src/app/**/page.tsx`) ustawia własne metadane przez `generateMetadata` lub `metadata`, zbudowane funkcją `buildMetadata` z `@hub-cnc/core` z pola `seo` wpisu treści. Strona, która dziedziczy tylko domyślne metadane root layoutu, a nie jest stroną główną, to ustalenie **major**.
- `title` i `description` pochodzą z plików treści (`packages/content/data/**`) i przechodzą przez `seoSchema` (title do 60 znaków, description 50–160 znaków). Tekst SEO wpisany na sztywno w komponencie lub stronie to ustalenie **major**.
- Wartości `title` i `description` są unikalne w całym serwisie. Porównaj nowe wartości ze wszystkimi wpisami `seo` w `packages/content/data/`. Duplikat to ustalenie **major**.
- Każda strona ma canonical (`alternates.canonical`) zbudowany z `localizedPath()`, a nie ze sklejanego tekstu.

### 2. Hierarchia nagłówków (major)

- Każda strona ma dokładnie jeden `<h1>`, który opisuje jej treść. Brak `<h1>` lub więcej niż jeden to ustalenie **major**.
- Poziomy nie są pomijane (`h2` → `h4` bez `h3` to błąd), a kolejne sekcje zaczynają się od właściwego poziomu. Sprawdzaj wyrenderowaną stronę, nie pojedynczy plik: layout, widok i komponenty składają się na jedną hierarchię.
- Komponenty wielokrotnego użytku z `@hub-cnc/ui` nie wymuszają poziomu nagłówka. Poziom przychodzi przez prop.
- Nagłówek nie służy do stylowania tekstu, a pogrubiony akapit nie udaje nagłówka. Wygląd zmieniasz klasami.

### 3. Dane strukturalne schema.org: `LocalBusiness` (major)

- Strona główna i `/kontakt/` zawierają JSON-LD (`<script type="application/ld+json">`) typu `LocalBusiness` (może być razem z `Organization`). Brak go na tych stronach albo usunięcie go w diffie to ustalenie **major**.
- Adres w JSON-LD to `PostalAddress` z wartościami: `streetAddress: "Krasne 961A"`, `postalCode: "36-007"`, `addressLocality: "Krasne"`, `addressCountry: "PL"`. Adres, nazwa, telefon, e-mail i godziny otwarcia pochodzą z `getCompany()` (`packages/content/data/company/<locale>.json`), a nie z literałów w kodzie. Inny adres w JSON-LD lub w danych firmy to ustalenie **major**. Ustalenie wskazuje plik treści do poprawienia.
- Dane w JSON-LD muszą być zgodne z danymi widocznymi na stronie (stopka, kontakt).
- Obiekty JSON-LD są typowane przez `schema-dts`. Przy serializacji znaki `<` są zamieniane na `<`, żeby treść nie mogła zamknąć znacznika `<script>`. Brak tej zamiany to ustalenie **blocker** (XSS).
- Podstrony oferty mają `Service`, podstrony poza główną `BreadcrumbList`, realizacje `CreativeWork`, zgodnie ze standardami inżynieryjnymi. Brak tych typów w nowej trasie to ustalenie **minor**.

### 4. Obrazy przez `next/image` z `alt` i wymiarami (major)

- Każdy obraz treściowy renderuje komponent `Image` z `next/image`. Surowy `<img>`, obraz w CSS (`background-image`) zamiast treści lub obraz w `public/` dołączany bez `next/image` to ustalenie **major**.
- Każdy `Image` ma `alt`. Tekst `alt` pochodzi z pliku treści (pole wymagane schematem Zod), a nie z nazwy pliku. Obraz dekoracyjny ma `alt=""`. Brak `alt` to ustalenie **major**.
- Każdy `Image` ma wymiary: `width` i `height`, statyczny import (wymiary z pliku) albo `fill` z `sizes` w kontenerze o ustalonych proporcjach. Brak wymiarów powoduje przesunięcia układu (CLS) i jest ustaleniem **major**.
- Obraz LCP (zwykle pierwszy obraz nad zgięciem) ma `preload` (w Next.js 16 zastępuje przestarzały `priority`), a pozostałe ładują się leniwie (domyślnie). Brak tego to ustalenie **minor**.

### 5. Kolory i odstępy tylko z tokenów (major)

- Kolory pochodzą wyłącznie z tokenów `@theme` w `packages/app/src/app/globals.css` (`bg-surface`, `text-ink`, `text-muted`, `bg-brand` itd.). Odstępy, rozmiary i promienie pochodzą ze skali Tailwind, którą wyznacza token `--spacing`, albo z tokenów dopisanych do `@theme`.
- Ustalenie **major** zgłaszasz dla każdej z tych sytuacji:
  - wartość dowolna w klasie Tailwind (`p-[13px]`, `mt-[2.3rem]`, `text-[#333]`, `bg-[rgb(…)]`, `gap-[7px]`),
  - kolor wpisany wprost w TSX, CSS lub konfiguracji (`#hex`, `rgb()`, `hsl()`, `oklch()`), poza definicją tokenu w `@theme`,
  - `style={{ … }}` z kolorem lub odstępem,
  - `!important` lub modyfikator `!` w klasie Tailwind,
  - kolor z domyślnej palety Tailwind (`text-gray-600`, `bg-blue-700`), który nie jest tokenem projektu.
- Kontekst, którego klasa nie obsługuje (np. `viewport.themeColor` w Next.js), czyta wartość z jednej stałej powiązanej z tokenem, a nie z nowego literału.
- Nowy token koloru wymaga sprawdzenia kontrastu (WCAG 2.2 AA) i wpisania wyniku w komentarzu przy tokenach. Brak wyniku to ustalenie **major**.
- Szybkie wyszukiwanie w diffie: `-\[`, `#[0-9a-fA-F]{3,8}\b`, `rgb\(|hsl\(|oklch\(`, `style=\{\{`, `!important`.

### 6. Teksty i dane firmy tylko z plików treści, nigdy wymyślone (blocker)

- Dane firmy (nazwa, adres, NIP, REGON, telefon, e-mail, godziny), usługi i oferta, park maszynowy (modele, producenci, parametry, zakresy obróbki), materiały, certyfikaty, realizacje, klienci i wszystkie liczby (lata na rynku, liczba maszyn, tolerancje, wymiary, terminy, ceny) pochodzą wyłącznie z `packages/content/data/**`, walidowanego schematem Zod, i trafiają do widoków przez zapytania z `@hub-cnc/content`.
- Takie dane wpisane na sztywno w komponencie, widoku, stronie, JSON-LD lub tekście interfejsu (`packages/app/src/i18n/ui/*.json`) to ustalenie **major**: przenieś je do pliku treści.
- Nowa lub zmieniona wartość w pliku treści, której nie potwierdza źródło od firmy (zgłoszenie, specyfikacja, dokument, wiadomość właściciela wskazana w PR lub w dzienniku zadania), jest uznawana za wymyśloną. To ustalenie **blocker**: fałszywe dane na stronie firmy wprowadzają klientów w błąd. Poprawka to usunięcie wartości albo wskazanie jej źródła, a nie zgadywanie innej.
- Wartość zastępcza (np. `ul. Przykładowa 1`, `kontakt@example.com`, `+48 000 000 000`) jest dopuszczalna tylko na etapie rozwoju. Zgłoś ją jako **minor**, a w diffie przygotowującym wdrożenie produkcyjne jako **blocker**.
- Teksty interfejsu (przyciski, etykiety, komunikaty) idą przez `t(locale, key)`. Tekst wpisany na sztywno w JSX to ustalenie **minor**.

### 7. Formularz zapytania: walidacja po obu stronach, bez logowania danych osobowych (blocker)

- Formularz zapytania używa jednego schematu Zod z `@hub-cnc/core` zarówno w komponencie klienckim, jak i w Server Action. Walidacja tylko po stronie klienta, tylko po stronie serwera albo dwa różne schematy to ustalenie **blocker**.
- Server Action nie ufa danym z przeglądarki. Waliduje cały payload (`safeParse`), w tym typ, rozmiar i liczbę załączników, oraz zabezpieczenia antyspamowe (honeypot, minimalny czas wypełnienia). Odpowiedź z błędem zawiera tylko `fieldErrors`, bez szczegółów wewnętrznych.
- Formularz działa bez JavaScriptu (progressive enhancement), a błędy pól są powiązane z polami (`aria-describedby`, `aria-invalid`). Brak tego to ustalenie **major**.
- Dane osobowe (imię, nazwisko, e-mail, telefon, nazwa firmy, treść wiadomości, nazwy i treść załączników, adres IP) nie trafiają do logów, `console.*`, narzędzi monitorowania błędów, analityki, adresów URL ani parametrów zapytania. Każde takie miejsce to ustalenie **blocker** (RODO). W logach wolno zapisać tylko identyfikator zgłoszenia, kod błędu i nazwę dostawcy.
- Wyjątek z dostawcy wysyłki logujesz bez obiektu żądania i bez payloadu, bo mogą zawierać dane osobowe.
- Wywołania sieciowe z przeglądarki idą przez `packages/app/src/lib/api/`, a klucze dostawcy czyta tylko `packages/app/src/env.ts` po stronie serwera.
- Test jednostkowy akcji obejmuje sukces, błąd walidacji, honeypot, zbyt szybką wysyłkę, błąd dostawcy i odrzucenie złego załącznika. Brak któregoś przypadku zgłoś zgodnie z bramką pokrycia testami wspólnego skilla.

## Weryfikacja w przeglądarce

Gdy diff zmienia stronę, wspólna bramka walidacji obejmuje też `pnpm test:e2e` (Playwright + axe, desktop i 390×844). Nowa trasa musi trafić do skanu axe. Jeśli testów E2E lub sprawdzenia w przeglądarce nie dało się uruchomić, napisz to w raporcie wprost i nie uznawaj reguł 2–5 za potwierdzone na wyrenderowanej stronie.
