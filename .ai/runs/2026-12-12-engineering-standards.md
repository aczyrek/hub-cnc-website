# Specyfikacja standardów inżynieryjnych i tech stacku

Cele:
- Zbadać i wybrać tech stack dla strony HUB-CNC (SSG, treści MDX/JSON, formularz z Zod i e-mailem, Lighthouse, WCAG 2.2 AA, PL z możliwością EN).
- Zdefiniować framework domenowy, konwencje nazw, jedno miejsce wywołań API klienta i minimalne wymagania bezpieczeństwa.
Specyfikacja: [.ai/specs/2026-12-12-engineering-standards.md](../specs/2026-12-12-engineering-standards.md)
Status: done

---

### 2026-12-12
Zakres: nowa specyfikacja `engineering-standards` (status `draft`), ten dziennik, dwa wnioski w `.ai/lessons.md`.
Decyzje/pułapki: Astro 7.5.1 + Actions + content collections, Tailwind 4, Biome, Vitest, Playwright + axe, LHCI. Wersje sprawdzone w rejestrze npm, a API Astro w typach pakietu, bo WebSearch i WebFetch były zablokowane. TypeScript przypięty do 6.x, bo `@astrojs/check` nie obsługuje 7.x. Hosting i e-mail są w „Otwartych pytaniach”.
Weryfikacja: tylko dokumentacja, bez kodu, więc nie ma buildu ani testów do uruchomienia. Przejrzałem specyfikację pod kątem spójności z AGENTS.md.
Do zrobienia: nic w tym zadaniu. Dalej: akceptacja specyfikacji przez użytkownika i zadanie „Scaffold” z sekcji 15.
