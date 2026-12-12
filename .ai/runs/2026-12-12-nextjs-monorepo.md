# Monorepo Next.js: plan faz i faza 1 (scaffold)

Cele:
- Zapisać plan z fazami dla strony HUB-CNC na Next.js (App Router), React, TypeScript i Tailwind w monorepo `packages/{app,core,content,ui}`.
- Wdrożyć standardy inżynieryjne w wersji przełożonej na Next.js.
- Zaktualizować `AGENTS.md` (zasady architektury) i `README.md` (opis architektury).
- Zrealizować pierwszą nieukończoną fazę planu i ją zweryfikować.
Specyfikacja: [.ai/specs/2026-12-12-nextjs-monorepo.md](../specs/2026-12-12-nextjs-monorepo.md), [.ai/specs/2026-12-12-engineering-standards.md](../specs/2026-12-12-engineering-standards.md)
Status: in-progress

---

### 2026-12-12
Zakres: specyfikacja monorepo z 5 fazami; faza 1: workspace pnpm, pakiety core (i18n, `localizedPath`, SEO), content (`company`), ui (`SkipLink`, `Container`), app (layout, strona główna, 404, nagłówki bezpieczeństwa), Biome z granicami, Vitest, Playwright + axe, CI; `AGENTS.md`, `README.md`, notka o zmianie stacku w standardach (status `in-progress`).
Decyzje/pułapki: odstępstwo na polecenie użytkownika: Next.js zamiast Astro ze standardów; plan zatwierdzony poleceniem „zapisz plan, potem zaimplementuj”. `{{FIRMA}}` = HUB-CNC z README; dane kontaktowe są tymczasowe (example.com). TS 6.0.3 (TS 7 bez JS API), Playwright 1.65.2 (1.66.0 blokuje `minimumReleaseAge`). Zależności runtime: next/react/react-dom (framework), zod (walidacja treści i env), server-only (blokada importu `content` w kliencie). Biome przeformatował `.ai/*.md`, przywrócone i wykluczone; 3 wnioski w `lessons.md`.
Weryfikacja: `pnpm check` OK, `pnpm test` 13/13, `pnpm build` OK (`/` i 404 statyczne), `pnpm test:e2e` 16/16 (axe WCAG 2.2 AA, desktop i 390×844), `pnpm audit --prod` bez podatności; ręcznie: reguły granic zgłaszają błędy, zły `postalCode` przerywa build, zrzut mobile obejrzany. Nie sprawdzono: CI na GitHubie, czytnik ekranu.
Do zrobienia: faza 2 (domeny treści, decyzja o MDX), potem fazy 3–5.

### 2026-12-12
Zakres: poprawka CI dla PR #4: `package-manager-cache: false` w `actions/setup-node@v5`.
Decyzje/pułapki: setup-node v5 sam włącza cache pnpm na podstawie `packageManager` i pada („Unable to locate executable file: pnpm”), bo pnpm instaluje dopiero `corepack enable`; wniosek w `lessons.md`. Weryfikacja: wynik CI na GitHubie po pushu.
Do zrobienia: faza 2 (domeny treści, decyzja o MDX), potem fazy 3–5.
