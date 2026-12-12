# Standardy inżynieryjne, tech stack i framework domenowy

Status: in-progress
Utworzono: 2026-12-12
Dziennik: .ai/runs/2026-12-12-engineering-standards.md, .ai/runs/2026-12-12-nextjs-monorepo.md

> **Zmiana 2026-12-12:** użytkownik wybrał Next.js (App Router) + React w monorepo zamiast Astro. Sekcje 1, 2, 3.3, 5 (konfiguracja), 6, 8.1, 8.3, 8.8, 12.3–12.4, 13 i 15 zastępuje specyfikacja [monorepo Next.js](2026-12-12-nextjs-monorepo.md). Pozostałe sekcje obowiązują w wersji przełożonej na Next.js, opisanej w tamtej specyfikacji.

## Kontekst i problem

HUB-CNC potrzebuje strony informacyjnej (zobacz [README.md](../../README.md)). Strona ma pokazywać ofertę, park maszynowy, realizacje i certyfikaty oraz zbierać zapytania ofertowe przez jeden formularz. Kodu jeszcze nie ma. Zanim powstanie, ustalamy w jednym miejscu:

- tech stack i powody jego wyboru,
- strukturę kodu opartą na konceptach domenowych,
- konwencje nazw plików, komponentów, tras i treści,
- standardy kodu, jakości, dostępności, SEO i wydajności,
- minimalne wymagania bezpieczeństwa.

Dzięki temu każdy agent i każdy człowiek będzie budować stronę tak samo.

**Zasada nadrzędna: świadoma prostota.** Strona to w praktyce zbiór statycznych dokumentów i jeden formularz. Nie dodajemy CMS-a, bazy danych, frameworka UI po stronie klienta, kolejki ani własnego backendu, dopóki konkretny, opisany problem tego nie wymaga. Każde takie rozszerzenie wymaga nowej specyfikacji (sekcja „Kiedy porzucić prostotę”).

### Jak powstał research

- Wersje pakietów sprawdzono w rejestrze npm 2026-12-12 (`npm view <pakiet> version`).
- API Astro 7.5.1 (`security.csp`, `security.checkOrigin`, `security.actionBodySizeLimit`, Actions, `astro:env`, i18n, `src/content.config.ts`, eksport `astro/zod`) sprawdzono w plikach typów pobranego pakietu `astro@7.5.1` (`dist/types/public/config.d.ts`).
- WebSearch i WebFetch były w tej sesji zablokowane. Pozostałe stwierdzenia o narzędziach, takie jak limity Resend czy działanie hostingu, pochodzą z wiedzy modelu. Trzeba je potwierdzić przy wdrożeniu (sekcja „Otwarte pytania”).

## Cele

- Wybrać tech stack, który bez dodatkowej pracy daje wynik Lighthouse ≥ 95 we wszystkich kategoriach.
- Zapewnić zgodność z WCAG 2.2 AA.
- Zdefiniować prosty framework domenowy: każdy koncept (`company`, `offer`, `machine-park`, `case-study`, `certificate`, `inquiry`) ma swój katalog, schemat, zapytania i komponenty.
- Ustalić jednolite konwencje nazw plików, komponentów, tras, treści i tłumaczeń.
- Zdefiniować jedno miejsce wywołań API po stronie klienta.
- Ustalić minimalny, sprawdzalny zestaw wymagań bezpieczeństwa i RODO dla formularza.
- Od początku przygotować strukturę pod wersję EN, bez budowania jej teraz.

## Poza zakresem

- Implementacja strony i bootstrap repozytorium. Będą to osobne zadania, a pierwsze z nich (scaffold) jest opisane w „Planie wdrożenia”.
- Projekt graficzny, identyfikacja wizualna i teksty marketingowe.
- Wybór konkretnego hostingu i domeny. Spec podaje rekomendację, a decyzja należy do użytkownika (sekcja „Otwarte pytania”).
- CMS, baza danych, panel administracyjny, konta użytkowników, kalkulator wyceny, blog.
- Wersja EN treści. Przygotowujemy tylko strukturę.

## Wymagania

1. Wszystkie strony poza endpointem formularza są generowane statycznie (SSG) w czasie budowania.
2. Treści leżą w repozytorium w plikach MDX (treści opisowe) i JSON (dane strukturalne). Zod waliduje je przy buildzie, a błędna treść przerywa build.
3. Formularz zapytania ofertowego:
   - działa bez JavaScriptu (progressive enhancement),
   - jest walidowany tym samym schematem Zod po stronie klienta i serwera,
   - wysyła e-mail do firmy i potwierdzenie do klienta,
   - przyjmuje załączniki, takie jak rysunki techniczne, w ustalonych limitach.
4. Lighthouse (mobile, CI): Performance ≥ 95, Accessibility = 100, Best Practices = 100, SEO = 100 na każdej trasie z listy kontrolnej.
5. Zgodność z WCAG 2.2 AA, sprawdzana automatycznie (axe) i ręcznie (klawiatura, czytnik ekranu, widok mobilny).
6. Domyślnym językiem jest polski, a trasy PL nie mają prefiksu. Dodanie EN ma wymagać tylko dodania treści, tłumaczeń UI i plików tras, bez zmian w domenach.
7. Wszystkie wywołania API z przeglądarki przechodzą przez jeden moduł `src/lib/api/`.
8. Minimalne wymagania bezpieczeństwa z sekcji „Bezpieczeństwo” są spełnione i sprawdzane w CI tam, gdzie da się to zautomatyzować.

## Projekt rozwiązania

### 1. Tech stack

| Obszar | Wybór | Wersja (npm, 2026-12-12) | Uzasadnienie |
|---|---|---|---|
| Framework | **Astro** | `astro` 7.5.1 | Domyślnie generuje HTML bez JS (SSG) i ma wyspy tylko tam, gdzie są potrzebne. W standardzie ma content collections z Zod, Actions dla formularza, i18n routing, optymalizację obrazów, CSP i ochronę CSRF. |
| Treści | Content collections + MDX | `@astrojs/mdx` 8.2.0 | Treści w repozytorium, typowane i walidowane przy buildzie, bez CMS-a. |
| Walidacja | **Zod 4** przez `astro/zod` | `zod` 4.6.7 | Jeden schemat dla treści, formularza i zmiennych środowiskowych. Importujemy go z `astro/zod`, żeby nie mieć dwóch kopii Zod. |
| Język | TypeScript, tryb `strictest` | `typescript` **6.x** | `@astrojs/check` 0.9.12 ma peer `typescript ^5 \|\| ^6`. TypeScript 7.0.2 jest już wydany, ale jeszcze nie jest obsługiwany. Podbijemy go, gdy `@astrojs/check` go obsłuży. |
| Style | **Tailwind CSS 4** przez `@tailwindcss/vite` | 4.3.5 | Generuje tylko użyte klasy, ma mały CSS i nie wymaga runtime'u. Tokeny projektu (kolory, odstępy) trzymamy w `@theme` w jednym pliku CSS. |
| Interakcje | Bez frameworka UI. Astro + skrypty `<script>` w TS | n/d | Strona nie ma stanu aplikacji. React, Vue i inne wyspy wolno dodać dopiero, gdy uzasadni to konkretny komponent, i wymaga to nowej specyfikacji. |
| Formularz (serwer) | **Astro Actions** (`accept: 'form'`) | w `astro` | Walidacja Zod, typowany wynik, `isInputError()` po stronie klienta, działa też jako zwykły `POST` formularza bez JS. |
| E-mail | **Resend** za portem `Mailer` | `resend` 6.44.0 | Proste API HTTP, które działa na Node i na edge. Port pozwala wymienić dostawcę na SMTP lub inny bez zmian w domenie. |
| Adapter i hosting | Adapter Astro dla wybranego hostingu | `@astrojs/cloudflare` 15.0.0 / `@astrojs/netlify` 8.2.15 / `@astrojs/vercel` 12.0.1 / `@astrojs/node` 11.2.0 | Adapter jest potrzebny tylko dla jednej akcji renderowanej na żądanie, a reszta jest prerenderowana. Rekomendacja i decyzja: „Otwarte pytania”. |
| Sitemap | `@astrojs/sitemap` | 3.7.8 | Sitemap z hreflang, gdy pojawi się EN. |
| JSON-LD | `schema-dts` (tylko typy) | 2.1.0 | Typowane dane strukturalne (Organization, Service, BreadcrumbList) bez kosztu w runtime. |
| Lint i format | **Biome** | `@biomejs/biome` 2.6.10 | Jedno szybkie narzędzie zamiast ESLint i Prettiera. Obsługuje TS, JSON i CSS oraz frontmatter i skrypty w `.astro`. Ma regułę `noRestrictedImports`, która pilnuje granic modułów. |
| Typy Astro | `@astrojs/check` (`astro check`) | 0.9.12 | Sprawdza typy w plikach `.astro`. |
| Testy jednostkowe | **Vitest** | `vitest` 5.1.2 | Testy schematów, zapytań domenowych, szablonów e-maili i akcji z zamockowanym `Mailer`. |
| Testy E2E i a11y | **Playwright** + `@axe-core/playwright` | 1.66.0 / 4.14.1 | Testy formularza (z JS i bez JS), nawigacji klawiaturą, widoku mobilnego oraz skan axe każdej trasy. |
| Budżety wydajności | **Lighthouse CI** | `@lhci/cli` 0.17.0 | Progi z wymagania 4 jako asercje w CI. |
| Runtime i pakiety | Node 24 LTS, **pnpm** | pnpm 12.x | Astro 7 wymaga Node `>=22.23.4`. pnpm daje szybkie, deterministyczne instalacje i opóźnienie aktualizacji (`minimumReleaseAge`). |
| CI | GitHub Actions | n/d | Repozytorium jest już na GitHubie. |

**Odrzucone alternatywy:**

- **Next.js** zawsze dostarcza runtime Reacta, ma większy koszt JS i więcej konfiguracji, żeby uzyskać czysty SSG. Nie potrzebujemy RSC ani stanu po stronie klienta.
- **Eleventy (11ty)** jest bardzo prosty, ale nie ma wbudowanych typowanych kolekcji, akcji formularza, optymalizacji obrazów ani i18n. Trzeba by je składać z wtyczek.
- **Headless CMS** i **baza danych** nie są potrzebne. Treści zmieniają się rzadko i może je edytować programista lub agent przez PR. Zapytania nie muszą być przechowywane, bo trafiają do skrzynki e-mail.
- **Formularz przez zewnętrzną usługę** (Formspree i podobne) oznacza mniej kodu, ale trudno w nim o wspólny schemat Zod, kontrolę nad danymi osobowymi (RODO) i obsługę załączników.

### 2. Struktura repozytorium

```
.
├── astro.config.ts
├── biome.json
├── lighthouserc.json
├── playwright.config.ts
├── vitest.config.ts
├── package.json / pnpm-lock.yaml
├── public/                     # tylko pliki serwowane 1:1: favicon, robots.txt, _headers
├── src/
│   ├── content.config.ts       # rejestr kolekcji; importuje schematy z domen
│   ├── content/                # TREŚCI (dane), pogrupowane po konceptach i językach
│   │   ├── company/pl.json
│   │   ├── offer/pl/frezowanie-cnc.mdx
│   │   ├── machine-park/pl.json
│   │   ├── case-study/pl/obudowa-aluminiowa.mdx
│   │   └── certificate/pl.json
│   ├── assets/                 # obrazy przetwarzane przez astro:assets, po konceptach
│   │   ├── offer/ machine-park/ case-study/ certificate/ brand/
│   ├── domains/                # FRAMEWORK DOMENOWY (sekcja 3)
│   │   ├── company/
│   │   ├── offer/
│   │   ├── machine-park/
│   │   ├── case-study/
│   │   ├── certificate/
│   │   └── inquiry/
│   ├── actions/index.ts        # rejestr Astro Actions; deleguje do domains/inquiry/server
│   ├── server/                 # adaptery infrastruktury (tylko serwer)
│   │   └── mail/resend-mailer.ts
│   ├── lib/
│   │   ├── api/                # JEDYNE miejsce wywołań API z przeglądarki (sekcja 6)
│   │   ├── seo/                # meta, canonical, hreflang, JSON-LD
│   │   └── utils/              # drobne, czyste funkcje bez zależności domenowych
│   ├── i18n/
│   │   ├── config.ts           # lista języków, język domyślny
│   │   ├── routes.ts           # mapa tras: klucz trasy → ścieżka w każdym języku
│   │   └── ui/pl.json          # teksty interfejsu (en.json dojdzie z wersją EN)
│   ├── ui/                     # generyczne komponenty bez wiedzy domenowej (Button, Section, Field)
│   ├── layouts/                # BaseLayout.astro, PageLayout.astro
│   ├── styles/global.css       # Tailwind + tokeny @theme
│   ├── env.d.ts
│   └── pages/                  # cienkie pliki tras (sekcja 5)
└── tests/
    ├── e2e/                    # Playwright: *.spec.ts
    └── unit/                   # wyjątkowo; domyślnie testy leżą obok kodu (*.test.ts)
```

### 3. Framework domenowy

#### 3.1 Koncepty

| Koncept | Czym jest | Źródło danych | Format | Strony |
|---|---|---|---|---|
| `company` | Dane firmy: nazwa, NIP, REGON, adres, kontakt, godziny, social media, opis „o firmie” | `src/content/company/<locale>.json` (jeden wpis na język) | JSON | stopka, `/o-firmie/`, `/kontakt/`, JSON-LD `Organization` |
| `offer` | Usługa, np. frezowanie CNC, toczenie CNC, produkcja części na zamówienie. Zawiera zakres, materiały, tolerancje, wielkości serii i powiązane maszyny | `src/content/offer/<locale>/<slug>.mdx` | MDX | `/oferta/`, `/oferta/<slug>/` |
| `machine-park` | Maszyna: typ, producent, model, liczba osi, przestrzeń robocza (mm), dokładność, zdjęcie | `src/content/machine-park/<locale>.json` (tablica, loader `file()`) | JSON | `/park-maszynowy/` |
| `case-study` | Realizacja: branża, problem, rozwiązanie, materiał, seria, zdjęcia. Ma referencje do `offer` i `machine-park` | `src/content/case-study/<locale>/<slug>.mdx` | MDX | `/realizacje/`, `/realizacje/<slug>/` |
| `certificate` | Certyfikat, np. ISO 9001: nazwa, wystawca, numer, ważność, plik PDF lub skan | `src/content/certificate/<locale>.json` | JSON | `/o-firmie/` (sekcja), strona główna (pasek zaufania) |
| `inquiry` | Zapytanie ofertowe: schemat formularza, akcja, port wysyłki, szablony e-maili. **Nie ma treści w `content/`.** | formularz | n/d | `/kontakt/` (formularz), sekcje CTA |

Nowy koncept dodajemy tylko wtedy, gdy ma własne dane lub zachowanie. Na przykład `faq` dodamy dopiero wtedy, gdy pojawią się pytania. Do tego czasu nie tworzymy pustych katalogów.

#### 3.2 Anatomia domeny

Każda domena w `src/domains/<concept>/` ma ten sam kształt. Tworzymy tylko te pliki, które są potrzebne:

```
src/domains/offer/
├── schema.ts          # schemat Zod treści + typ (z.infer); jedyne źródło prawdy o kształcie danych
├── queries.ts         # odczyt danych: getOffers(locale), getOffer(locale, slug); jedyne użycie getCollection/getEntry
├── queries.test.ts
├── components/        # komponenty prezentujące ten koncept: OfferCard.astro, OfferList.astro, OfferDetail.astro
├── views/             # pełne widoki stron: OfferListView.astro, OfferDetailView.astro (używane przez pages/)
└── index.ts           # publiczne API domeny: eksportuje typy i funkcje z queries.ts
```

Domena `inquiry` ma dodatkowo kod serwerowy i kliencki:

```
src/domains/inquiry/
├── schema.ts          # inquirySchema (pola + limity załączników); współdzielony klient/serwer, BEZ importów serwerowych
├── schema.test.ts
├── mailer.ts          # port: interface Mailer { send(message: MailMessage): Promise<void> }
├── server/
│   ├── submit-inquiry.ts       # przypadek użycia: anti-spam → mapowanie → mailer.send ×2 → wynik
│   ├── submit-inquiry.test.ts  # z fałszywym Mailer
│   └── emails/                 # szablony: inquiry-notification.ts, inquiry-confirmation.ts (tekst + prosty HTML)
├── components/        # InquiryForm.astro, InquiryCta.astro
└── client/
    └── inquiry-form.ts # progressive enhancement: walidacja inline, wysyłka przez src/lib/api
```

#### 3.3 Reguły zależności

```
pages/ ──▶ domains/*/views ──▶ domains/*/components ──▶ ui/
   │              │
   │              └──▶ domains/*/index.ts (queries) ──▶ astro:content
   └──▶ layouts/ ──▶ lib/seo, i18n
actions/ ──▶ domains/inquiry/server ──▶ domains/inquiry/mailer (port) ◀── server/mail (adapter)
domains/inquiry/client ──▶ lib/api ──▶ astro:actions
```

1. `pages/` nie wołają `getCollection` ani `getEntry`. Dane pobierają przez `domains/<concept>/index.ts` albo renderują gotowy widok z `views/`.
2. Domena nie importuje wewnętrznych plików innej domeny. Wolno jej importować tylko jej `index.ts`. Powiązania między treściami zapisujemy przez `reference('offer')` w schemacie, a nie przez kopiowanie danych.
3. `ui/` nie zna domen. Komponent, który wie, czym jest maszyna, należy do `domains/machine-park/components/`.
4. Kod z `domains/inquiry/server/` i `src/server/` nigdy nie trafia do przeglądarki. `schema.ts` nie może importować niczego serwerowego.
5. Granice egzekwuje reguła Biome `noRestrictedImports`, skonfigurowana per katalog przez `overrides`. Naruszenie granicy przerywa `pnpm check`.

#### 3.4 Schematy treści: wzór

```ts
// src/domains/offer/schema.ts
import { z } from 'astro/zod';
import { reference } from 'astro:content';
import { seoSchema } from '../../lib/seo/schema';

export const offerSchema = ({ image }: { image: () => z.ZodType }) =>
  z.object({
    title: z.string().min(1),
    summary: z.string().max(200),
    order: z.number().int(),                    // kolejność na liście
    translationKey: z.string(),                 // łączy PL i EN tego samego wpisu
    cover: image(),
    coverAlt: z.string().min(1),                // alt wymagany przez schemat (a11y)
    materials: z.array(z.string()).default([]),
    machines: z.array(reference('machine-park')).default([]),
    seo: seoSchema,                             // title ≤ 60, description 50–160 znaków
    draft: z.boolean().default(false),
  });

export type Offer = z.infer<ReturnType<typeof offerSchema>>;
```

`src/content.config.ts` tylko rejestruje kolekcje. Każdą definiuje funkcja `defineCollection({ loader: glob(...) | file(...), schema })`, a sam schemat importuje z domeny. Wymogi SEO i dostępności treści, takie jak `alt`, długość `description` czy wymagany `title`, są częścią schematu. Treść, która ich nie spełnia, przerywa build.

### 4. Konwencje nazw

| Element | Konwencja | Przykład |
|---|---|---|
| Katalogi domen i kolekcji | kebab-case, liczba pojedyncza, po angielsku | `machine-park`, `case-study` |
| Pliki TS (moduły) | kebab-case | `submit-inquiry.ts`, `resend-mailer.ts` |
| Stałe nazwy plików w domenie | `schema.ts`, `queries.ts`, `mailer.ts`, `index.ts` | n/d |
| Komponenty i layouty `.astro` | PascalCase z prefiksem konceptu | `OfferCard.astro`, `MachineParkTable.astro`, `CaseStudyGallery.astro`, `InquiryForm.astro` |
| Widoki stron | PascalCase + `View` | `OfferDetailView.astro` |
| Generyczne UI | PascalCase bez prefiksu domeny | `Button.astro`, `Section.astro`, `FormField.astro` |
| Testy | obok kodu: `*.test.ts`; E2E: `tests/e2e/<obszar>.spec.ts` | `schema.test.ts`, `inquiry-form.spec.ts` |
| Identyfikatory w kodzie | angielskie: zmienne i funkcje w camelCase, typy w PascalCase, stałe globalne w SCREAMING_SNAKE_CASE | `getOffers`, `Offer`, `MAX_ATTACHMENT_BYTES` |
| Pliki treści i slugi | kebab-case, **bez polskich znaków**, w języku treści | `frezowanie-cnc.mdx`, `toczenie-cnc.mdx` |
| Pola we frontmatter i JSON | camelCase, angielskie | `coverAlt`, `translationKey`, `workEnvelopeMm` |
| Jednostki w nazwach pól | sufiks jednostki | `toleranceMm`, `maxDiameterMm`, `spindleRpm` |
| Obrazy | `src/assets/<concept>/<slug>-<opis>.<ext>`, kebab-case | `src/assets/offer/frezowanie-cnc-cover.jpg` |
| Klucze tłumaczeń UI | kropkowane, `<obszar>.<element>` | `inquiry.field.email.label`, `nav.offer` |
| Klucze tras | camelCase, angielskie | `offerList`, `offerDetail`, `caseStudyDetail` |
| Zmienne środowiskowe | SCREAMING_SNAKE_CASE, z prefiksem dostawcy lub obszaru | `RESEND_API_KEY`, `INQUIRY_TO_EMAIL` |
| Gałęzie i commity | zgodnie z historią repozytorium: komunikat po angielsku w trybie rozkazującym | `Add offer domain schema` |

Kod, komentarze i nazwy techniczne piszemy po angielsku. Treści, teksty UI i dokumentację projektu (`.ai/`, `README.md`) piszemy po polsku.

### 5. Trasy i i18n

Konfiguracja Astro: `i18n: { locales: ['pl'], defaultLocale: 'pl', routing: { prefixDefaultLocale: false } }`. `'en'` dopisujemy dopiero razem z treściami EN.

Astro nie tłumaczy segmentów ścieżek, dlatego trzymamy jedną mapę tras `src/i18n/routes.ts`:

```ts
export const routes = {
  home:            { pl: '/',                    en: '/en/' },
  offerList:       { pl: '/oferta/',             en: '/en/services/' },
  offerDetail:     { pl: '/oferta/[slug]/',      en: '/en/services/[slug]/' },
  machinePark:     { pl: '/park-maszynowy/',     en: '/en/machine-park/' },
  caseStudyList:   { pl: '/realizacje/',         en: '/en/case-studies/' },
  caseStudyDetail: { pl: '/realizacje/[slug]/',  en: '/en/case-studies/[slug]/' },
  about:           { pl: '/o-firmie/',           en: '/en/about/' },
  contact:         { pl: '/kontakt/',            en: '/en/contact/' },
  inquirySent:     { pl: '/kontakt/dziekujemy/', en: '/en/contact/thank-you/' },
  privacy:         { pl: '/polityka-prywatnosci/', en: '/en/privacy-policy/' },
} as const satisfies Record<string, Record<Locale, string>>;
```

Zasady:

1. Linki wewnętrzne buduje wyłącznie funkcja `localizedPath(routeKey, locale, params?)`. Nie wpisujemy ścieżek ręcznie w `href`. Test jednostkowy sprawdza, że każdy klucz z `routes` ma plik w `src/pages/`.
2. Pliki w `src/pages/` są cienkie. Zawierają tylko `getStaticPaths`, wybór języka i render widoku z domeny, np. `src/pages/oferta/[slug].astro` renderuje `<OfferDetailView locale="pl" … />`. Wersja EN to drugi cienki plik `src/pages/en/services/[slug].astro`.
3. Ścieżki kończą się ukośnikiem (`trailingSlash: 'always'`). Każda strona ma jeden kanoniczny URL.
4. Teksty UI trzymamy w `src/i18n/ui/<locale>.json`. Funkcja `t(locale, key)` jest typowana kluczami z `pl.json`, więc brakujący klucz EN to błąd typów.
5. Wpisy treści w różnych językach łączy `translationKey`. Z niego powstaje przełącznik języka i znaczniki `hreflang`. Wpis bez tłumaczenia nie dostaje linku `hreflang`.
6. Strony 404 (`src/pages/404.astro`) i strona polityki prywatności są obowiązkowe.

### 6. Jedno miejsce wywołań API po stronie klienta

Strona ma jedno API: akcję `inquiry.submit`. Mimo to od początku obowiązuje reguła:

- **Tylko `src/lib/api/` importuje `astro:actions` po stronie klienta** i tylko ten moduł używa `fetch` w przeglądarce.
- `src/lib/api/client.ts` eksportuje funkcje o nazwach przypadków użycia, np. `submitInquiry(formData: FormData): Promise<ApiResult<InquiryAccepted>>`, które opakowują `actions.inquiry.submit`.
- `ApiResult<T>` to unia rozłączna: `{ ok: true, data } | { ok: false, kind: 'validation', fieldErrors } | { ok: false, kind: 'rate-limited' | 'server' | 'network', message }`. Mapowanie `isInputError()` i `isActionError()` odbywa się tutaj, więc komponenty nie znają szczegółów Astro.
- Moduł ustawia timeout (`AbortSignal.timeout(15_000)`) i jednolicie mapuje błędy sieci.
- Regułę egzekwuje Biome `noRestrictedImports`: `astro:actions` jest zabronione wszędzie poza `src/lib/api/**` i `src/actions/**`.

Formularz działa też bez JS. Wtedy `<form method="POST" action={actions.inquiry.submit}>` wysyła dane wprost, a strona odczytuje wynik przez `Astro.getActionResult()`. Dlatego `/kontakt/` jest **jedyną** stroną renderowaną na żądanie (`export const prerender = false`). Zanim to wdrożymy, sprawdzimy, czy dla `/kontakt/` wystarczy prerender z akcją wywoływaną tylko z JS i z przekierowaniem po `POST`. Jeśli tak, zostawiamy w pełni statyczny HTML.

### 7. Formularz zapytania ofertowego (`inquiry`)

**Pola (`inquirySchema`):**

| Pole | Typ i walidacja | `autocomplete` |
|---|---|---|
| `name` | string, 2–100 znaków, trim | `name` |
| `company` | string, ≤ 150, opcjonalne | `organization` |
| `email` | `z.email()`, ≤ 254 | `email` |
| `phone` | string, ≤ 30, wzorzec telefonu, opcjonalne | `tel` |
| `serviceKey` | enum kluczy `offer` (z treści) lub `other` | n/d |
| `material` | string, ≤ 100, opcjonalne | n/d |
| `quantity` | int, 1–1 000 000, opcjonalne | n/d |
| `deadline` | data ISO, nie w przeszłości, opcjonalne | n/d |
| `message` | string, 20–5000 znaków | n/d |
| `attachments` | 0–5 plików, każdy ≤ 10 MB, razem ≤ 20 MB; rozszerzenia: `pdf, step, stp, igs, iges, dxf, dwg, stl, png, jpg, jpeg` | n/d |
| `consent` | `z.literal(true)`: zgoda na przetwarzanie danych w celu przygotowania oferty | n/d |
| `website` | honeypot, musi być pusty, ukryty przed użytkownikami i czytnikami | `off` |
| `startedAt` | znacznik czasu renderu formularza. Odrzucamy wysyłkę szybszą niż 3 s | n/d |

**Przepływ `submitInquiry` (serwer):**

1. Astro Actions waliduje dane schematem Zod. Przy błędzie klient dostaje `fieldErrors`.
2. Anti-spam: honeypot i minimalny czas wypełnienia. Przy podejrzeniu spamu serwer zwraca „sukces” bez wysyłki, żeby bot nie dostał sygnału.
3. Załączniki są weryfikowane jeszcze raz po stronie serwera: rozmiar, rozszerzenie i sygnatura pliku (magic bytes) dla PDF, PNG i JPG. Nazwy plików są sanityzowane.
4. `mailer.send()` wysyła powiadomienie do `INQUIRY_TO_EMAIL` z danymi i załącznikami oraz z `Reply-To` ustawionym na adres klienta.
5. `mailer.send()` wysyła klientowi potwierdzenie: krótkie, bez załączników i bez powtarzania całej treści, żeby formularz nie służył do wysyłania spamu na cudze adresy.
6. Wynik to `{ ok: true, reference }`, gdzie `reference` to krótki identyfikator zapytania podawany w obu e-mailach. Błąd dostawcy jest logowany bez danych osobowych, a klient dostaje komunikat z alternatywnym kontaktem (e-mail lub telefon firmy).

**Konfiguracja:** `security.actionBodySizeLimit` podnosimy z domyślnego 1 MB do 21 MB (20 MB plików + pola). Limit hostingu i dostawcy e-mail trzeba potwierdzić (sekcja „Otwarte pytania”). Jeśli któryś jest niższy, obniżamy limity w `inquirySchema`, bo to jedno źródło prawdy dla klienta i serwera.

**Dostępność formularza (WCAG 2.2 AA):**

- Każde pole ma widoczny `<label>`, a pola wymagane mają oznaczenie tekstowe, nie tylko kolor.
- Błędy są powiązane z polem przez `aria-describedby` i `aria-invalid`. Po nieudanej wysyłce fokus przechodzi do podsumowania błędów z linkami do pól.
- Walidacja inline uruchamia się dopiero po opuszczeniu pola (`blur`), a nie przy każdym naciśnięciu klawisza.
- Formularz nie ma interaktywnej CAPTCHA. Kryterium 3.3.8 dotyczy uwierzytelniania, ale stosujemy tę samą zasadę. Turnstile dodamy tylko w trybie bez zagadki, jeśli pojawi się spam.
- Po błędzie wpisane dane zostają w formularzu, także bez JS (3.3.7 Redundant Entry).
- Cele dotykowe mają co najmniej 24×24 px (2.5.8), a fokus nie jest zasłonięty przez przyklejony nagłówek (2.4.11, `scroll-padding-top`).

### 8. Standardy kodu

1. **TypeScript:** `extends: "astro/tsconfigs/strictest"`. Zakazane są `any`, `@ts-ignore` i `!` (non-null assertion), poza miejscami z komentarzem uzasadnienia.
2. **Granice systemu walidujemy Zodem:** treści, dane formularza i zmienne środowiskowe. Wewnątrz systemu ufamy typom.
3. **Zmienne środowiskowe** deklarujemy w `env.schema` przez `envField` z `astro:env`. Sekrety mają `context: 'server', access: 'secret'`. Bezpośrednie `process.env` i `import.meta.env` są zakazane.
4. **Eksporty:** nazwane. Eksport domyślny tylko tam, gdzie wymaga go narzędzie, np. pliki konfiguracyjne.
5. **Funkcje czyste tam, gdzie to możliwe.** Efekty uboczne (e-mail, `fetch`) trzymamy tylko w `server/`, w `src/server/` i w `src/lib/api/`.
6. **Komponenty Astro:** propsy typujemy przez `interface Props`. Komponent nie pobiera danych sam, tylko robią to widoki. Wyjątkiem są layouty, które czytają `company`.
7. **HTML przed JS:** semantyczne elementy (`<nav>`, `<main>`, `<article>`, `<button>`), a nie `div` z obsługą `onclick`. JS służy wyłącznie do ulepszeń.
8. **Budżet JS:** 0 KB na stronach treści i ≤ 15 KB (gzip) na `/kontakt/`. Przekroczenie wymaga uzasadnienia w specyfikacji.
9. **CSS:** klasy Tailwind w komponentach, a tokeny w `@theme` w `src/styles/global.css`. Bez wartości „magicznych” spoza tokenów i bez `!important`.
10. **Obrazy:** wyłącznie `<Image>`/`<Picture>` z `astro:assets` (AVIF/WebP, `width`/`height`, `loading="lazy"`). Obraz LCP dostaje `loading="eager"` i `fetchpriority="high"`. Zdjęcia nie trafiają do `public/`.
11. **Czcionki:** stos systemowy albo jedna samohostowana czcionka variable przez Fonts API Astro (`fonts`), z `font-display: swap` i preloadem tylko dla kroju nagłówków.
12. **Błędy:** użytkownik nie widzi stack trace'ów ani komunikatów dostawców. Logujemy tylko kod błędu, identyfikator zapytania i nazwę dostawcy, bez danych osobowych.
13. **Komentarze** wyjaśniają „dlaczego”, a nie „co”. Bez zakomentowanego kodu.
14. **Zależności:** każda nowa zależność runtime wymaga jednego zdania uzasadnienia w dzienniku zadania. Preferujemy API platformy (`FormData`, `URL`, `Intl`).

### 9. Wzorce projektowe

| Wzorzec | Gdzie | Po co |
|---|---|---|
| **Moduł domenowy** (feature folder) | `src/domains/<concept>/` | Wszystko o koncepcie w jednym miejscu: łatwo znaleźć, łatwo usunąć. |
| **Schema-first** | `schema.ts` każdej domeny | Jeden schemat Zod daje typ, walidację treści, walidację formularza i wymogi SEO/a11y. |
| **Repository / Query module** | `queries.ts` | Ukrywa `astro:content`, filtruje szkice i język, sortuje. Strony nie znają źródła danych, więc późniejszy CMS zmieni tylko ten plik. |
| **Port i adapter** | `inquiry/mailer.ts` + `src/server/mail/resend-mailer.ts` | Domena nie zna Resend. Testy używają fałszywego `Mailer`, a zmiana dostawcy to nowy adapter. |
| **Use case (przypadek użycia)** | `inquiry/server/submit-inquiry.ts` | Logika biznesowa wysyłki jest niezależna od Astro Actions. Akcja w `src/actions/` tylko ją wywołuje. |
| **API gateway po stronie klienta** | `src/lib/api/client.ts` | Jedno miejsce wywołań sieciowych i mapowania błędów (sekcja 6). |
| **Result zamiast wyjątków na granicy** | `ApiResult<T>` | Formularz obsługuje każdy wynik jawnie, a TypeScript pilnuje kompletności (`switch` + `never`). |
| **Progressive enhancement** | `InquiryForm.astro` + `client/inquiry-form.ts` | Formularz działa bez JS, a JS poprawia tylko wygodę. |
| **Thin pages** | `src/pages/**` | Trasy są tylko wiązaniem URL → widok, więc EN to kopia kilkulinijkowego pliku. |

**Antywzorce, których unikamy:** globalny store, warstwa „services” bez logiki, generyczne `utils.ts` z kodem domenowym, abstrakcje „na zapas” dla jednego wywołania, kopiowanie danych `company` (adresu, telefonu) do wielu plików treści.

### 10. SEO

- Layout ustawia `<html lang>`, `<title>`, `meta description`, canonical, Open Graph (`og:image` generowany z okładki) i `hreflang` (gdy jest EN) na podstawie pola `seo` lub domyślnych danych `company`.
- JSON-LD: `Organization` + `LocalBusiness` na stronie głównej i w `/kontakt/`, `Service` na stronach oferty, `BreadcrumbList` na podstronach, `CreativeWork` dla realizacji. Typy pochodzą z `schema-dts`.
- `@astrojs/sitemap` z `site` ustawionym w configu. `public/robots.txt` wskazuje na sitemap. Szkice (`draft: true`) nie trafiają do builda produkcyjnego.
- Każda strona ma jeden `<h1>` i logiczną hierarchię nagłówków, co sprawdza test E2E.

### 11. Dostępność (WCAG 2.2 AA): minimum

- Link „Przejdź do treści” i landmarki (`header`, `nav`, `main`, `footer`).
- Kontrast tekstu ≥ 4.5:1, a dużego tekstu i elementów UI ≥ 3:1. Tokeny kolorów sprawdzamy raz, przy ich definiowaniu.
- Widoczny fokus (`:focus-visible`) o kontraście ≥ 3:1, bez usuwania obrysu bez zamiennika.
- Nawigacja mobilna działa z klawiatury, a `Esc` zamyka menu. Menu to `<button aria-expanded>` z listą linków, a nie `role="menu"`.
- Galerie realizacji: każdy obraz ma `alt` wymagany schematem. Obrazy dekoracyjne mają `alt=""`.
- Respektujemy `prefers-reduced-motion`. Nie używamy automatycznych karuzel.
- Tabela parku maszynowego to prawdziwa `<table>` z `<caption>` i `<th scope>`. Na mobile przewijamy ją poziomo w kontenerze z `tabindex="0"` i etykietą albo pokazujemy jako karty.
- Test ręczny przy każdej zmianie UI: obsługa klawiaturą, VoiceOver lub NVDA na formularzu, powiększenie do 200% i 400% (reflow), szerokość 320 px.

### 12. Bezpieczeństwo: minimalne wymagania

1. **Sekrety** (`RESEND_API_KEY`) są tylko w zmiennych środowiskowych hostingu, deklarowane jako `envField.string({ context: 'server', access: 'secret' })`. `.env` jest w `.gitignore`, a w repozytorium leży `.env.example` bez wartości.
2. **Walidacja po stronie serwera** zawsze, niezależnie od klienta. Obejmuje limity długości wszystkich pól, limity rozmiaru, liczby i typu plików oraz `security.actionBodySizeLimit`.
3. **CSRF:** zostawiamy `security.checkOrigin: true` (domyślnie). Ta opcja działa dla żądań na żądanie z typami formularzowymi.
4. **CSP:** `security.csp: true` w Astro. Astro generuje `<meta http-equiv="content-security-policy">` z hashami własnych skryptów i stylów. Nie dodajemy skryptów zewnętrznych. Wyjątek, np. Turnstile, wymaga wpisu w `scriptDirective.resources`.
5. **Nagłówki HTTP** z konfiguracji hostingu (`public/_headers` lub odpowiednik):
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains`,
   - `X-Content-Type-Options: nosniff`,
   - `Referrer-Policy: strict-origin-when-cross-origin`,
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`,
   - `Content-Security-Policy: frame-ancestors 'none'`, bo tej dyrektywy nie da się ustawić w `<meta>`.
6. **Wstrzykiwanie w e-mailach:** dane użytkownika w szablonach HTML są escapowane. Nagłówki `Subject` i `Reply-To` są budowane z wartości po walidacji, bez znaków nowej linii. Adres odbiorcy powiadomienia pochodzi wyłącznie z konfiguracji.
7. **Załączniki** nie są zapisywane na dysku ani w storage'u. Przechodzą tylko w pamięci do e-maila. Obowiązuje whitelist rozszerzeń, sprawdzanie sygnatur i sanityzacja nazw. Serwer nie parsuje ani nie renderuje treści plików.
8. **Anti-spam:** honeypot i minimalny czas wypełnienia (v1). Jeśli pojawi się spam, dodajemy rate limiting po IP w mechanizmie hostingu (np. reguła WAF lub limiter platformy) albo Cloudflare Turnstile w trybie bez zagadki. Wymaga to wpisu w dzienniku i aktualizacji tej specyfikacji.
9. **Zależności:** lockfile w repozytorium, `pnpm install --frozen-lockfile` w CI, `pnpm audit --prod` w CI (błąd przy `high`), Renovate lub Dependabot, `minimumReleaseAge` w pnpm (np. 3 dni) jako ochrona przed świeżo przejętymi pakietami.
10. **RODO:**
    - pod formularzem jest klauzula informacyjna (administrator, cel, podstawa, okres przechowywania w skrzynce, prawa) z linkiem do `/polityka-prywatnosci/`,
    - dane osobowe nie są zapisywane poza skrzynką firmy i logiem dostawcy e-mail (wybieramy region UE, jeśli jest dostępny),
    - bez cookies śledzących. Ewentualna analityka musi działać bez cookies (np. Plausible lub Cloudflare Web Analytics), więc nie potrzebujemy banera cookies,
    - umowa powierzenia (DPA) z dostawcą e-mail i hostingu.
11. **Brak danych technicznych w odpowiedziach:** bez stack trace'ów, bez nagłówka `X-Powered-By`, a strona 404 nie ujawnia struktury plików.

### 13. Jakość i CI

Skrypty w `package.json`:

| Skrypt | Polecenie |
|---|---|
| `dev` / `build` / `preview` | `astro dev` / `astro build` / `astro preview` |
| `check` | `biome ci . && astro check` |
| `test` | `vitest run` |
| `test:e2e` | `playwright test` (na buildzie, przez `astro preview`) |
| `lhci` | `lhci autorun` |
| `verify` | `pnpm check && pnpm test && pnpm build && pnpm test:e2e && pnpm lhci`. Uruchamiamy go przed każdym commitem z kodem (punkt 5 `AGENTS.md`) |

GitHub Actions (każdy PR) uruchamia kolejno: `pnpm install --frozen-lockfile`, `pnpm audit --prod --audit-level high`, `check`, `test`, `build`, `test:e2e` (Chromium + WebKit mobile), `lhci` z asercjami z wymagania 4 na trasach `/`, `/oferta/`, `/oferta/<pierwszy-slug>/`, `/park-maszynowy/`, `/realizacje/`, `/kontakt/`.

Minimalny zestaw testów:

- **unit:** każdy `schema.ts` (poprawne i błędne przykłady), `queries.ts` (filtrowanie szkiców i języka, sortowanie), `submit-inquiry.ts` (sukces, honeypot, za szybka wysyłka, błąd dostawcy, odrzucenie złego załącznika), `localizedPath` (każdy klucz trasy ma plik strony).
- **e2e:** wysłanie formularza z JS i bez JS (z fałszywym adapterem `Mailer` wybieranym przez `MAIL_DRIVER=fake` w środowisku testowym), komunikaty błędów i fokus, nawigacja klawiaturą, menu mobilne (390×844), skan axe każdej trasy bez naruszeń.

### 14. Kiedy porzucić prostotę

| Sygnał | Rozwiązanie | Wymaga |
|---|---|---|
| Treści regularnie edytuje osoba nietechniczna | Git-based CMS (np. Keystatic albo Decap) na tych samych plikach MDX/JSON. Zmienia się tylko proces edycji, a `queries.ts` zostaje | nowej specyfikacji |
| Firma chce historii zapytań, statusów lub CRM | Wysyłka do CRM przez dodatkowy adapter za tym samym przypadkiem użycia. Baza danych dopiero wtedy, gdy CRM nie wystarczy | nowej specyfikacji |
| Spam mimo honeypota | Rate limiting w hostingu i/lub Turnstile (sekcja 12.8) | aktualizacji tej specyfikacji |
| Interaktywny komponent ze stanem (np. konfigurator) | Pojedyncza wyspa z lekkim frameworkiem, np. Preact, ładowana `client:visible` | nowej specyfikacji z budżetem JS |
| Załączniki większe niż limit e-maila | Bezpośredni upload do storage'u przez podpisany URL i link w e-mailu | nowej specyfikacji |

### 15. Plan wdrożenia (kolejne zadania)

1. **Scaffold:** Astro 7 + TS strictest + Tailwind 4 + Biome + Vitest + Playwright + LHCI + CI, layout bazowy, i18n config, `routes.ts`, strona główna i 404. Ta specyfikacja zmienia wtedy status na `in-progress`.
2. **Domeny treści:** `company`, `offer`, `machine-park`, `certificate`, `case-study`: schematy, przykładowe treści, widoki i trasy.
3. **Formularz `inquiry`:** schemat, akcja, port i adapter Resend, `src/lib/api`, progressive enhancement, testy, polityka prywatności.
4. **SEO i wydajność:** JSON-LD, sitemap, OG, nagłówki bezpieczeństwa, budżety LHCI.
5. **Wdrożenie** na wybrany hosting, domena, DPA. Po weryfikacji wszystkich kryteriów ta specyfikacja otrzymuje `Status: implemented`.

## Kryteria akceptacji

Specyfikacja jest zrealizowana, gdy w repozytorium:

- [ ] Stack z sekcji 1 jest zainstalowany, a wersje są przypięte w `pnpm-lock.yaml`.
- [ ] Struktura katalogów odpowiada sekcji 2, a każda domena z sekcji 3.1 ma `schema.ts`, `queries.ts` (lub serwerowy przypadek użycia w `inquiry`) i `index.ts`.
- [ ] `pnpm check` zgłasza błąd przy imporcie `astro:actions` poza `src/lib/api/` i `src/actions/` oraz przy imporcie plików wewnętrznych innej domeny.
- [ ] `pnpm build` przerywa się na treści bez `coverAlt` lub z `seo.description` dłuższym niż 160 znaków.
- [ ] Wszystkie linki wewnętrzne powstają przez `localizedPath`, a test sprawdza kompletność `routes.ts`.
- [ ] Formularz działa bez JS i z JS, poprawnie wysyła oba e-maile (zweryfikowane na środowisku podglądu z prawdziwym dostawcą) i odrzuca błędne dane oraz pliki po stronie serwera.
- [ ] Lighthouse CI przechodzi z progami z wymagania 4, a axe nie zgłasza naruszeń na żadnej trasie.
- [ ] Ręczny test a11y z sekcji 11 jest wykonany i opisany w dzienniku.
- [ ] Na produkcji są nagłówki z sekcji 12.5 i CSP z `<meta>` (sprawdzone `curl -I` i w DevTools).
- [ ] Na stronach treści nie ma skryptów JS, a `/kontakt/` mieści się w budżecie 15 KB gzip.
- [ ] `.env.example`, polityka prywatności i klauzula RODO istnieją.

## Otwarte pytania

1. **Hosting.** Rekomendacja: **Cloudflare (Workers/Pages + `@astrojs/cloudflare`)**, bo ma darmowy plan, CDN w Europie, plik `_headers`, wbudowany rate limiting i Turnstile, a Resend działa na nim przez `fetch`. Alternatywy: Netlify lub Vercel (podobna prostota), własny VPS z `@astrojs/node` (więcej utrzymania). Do potwierdzenia przy wyborze: limit rozmiaru żądania dla funkcji (wpływa na limit załączników) i region przetwarzania danych.
2. **Dostawca e-mail.** Rekomendacja: Resend, z weryfikacją domeny (SPF, DKIM, DMARC). Do potwierdzenia: aktualny limit rozmiaru wiadomości z załącznikami, dostępność regionu UE i DPA. Jeśli firma ma własny serwer SMTP, możliwy jest adapter SMTP, ale tylko na hostingu z Node.
3. **Załączniki w v1.** Czy formularz od razu przyjmuje pliki CAD (STEP, DXF, DWG)? To zwiększa limity i złożoność. Alternatywa na v1: bez plików i z informacją „rysunek prześlemy w odpowiedzi na e-mail”.
4. **Adresy e-mail:** na jaki adres trafiają zapytania (`INQUIRY_TO_EMAIL`) i z jakiego adresu firma wysyła potwierdzenia.
5. **Analityka:** czy jest potrzebna od startu. Jeśli tak, to w wersji bez cookies (sekcja 12.10).
6. **Obowiązki prawne dostępności:** czy firma podlega przepisom wdrażającym European Accessibility Act. Mikroprzedsiębiorstwa usługowe są z nich zwolnione, a strona B2B może nie być objęta. Niezależnie od odpowiedzi celujemy w WCAG 2.2 AA. Do potwierdzenia z firmą.
