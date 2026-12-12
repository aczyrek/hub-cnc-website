# Nadpisanie skilla om-code-review dla hub-cnc-website

Cele:
- Utworzyć `.ai/skills/om-code-review/SKILL.md` z regułami przeglądu specyficznymi dla strony firmowej (SEO, nagłówki, JSON-LD LocalBusiness z adresem Krasne 961A, 36-007 Krasne, next/image, tokeny, treści tylko z plików treści, formularz zapytania).
- Nie zmieniać reszty przepływu wspólnego skilla.
Specyfikacja: brak
Status: done

---

### 2026-12-12
Zakres: nowe `.ai/skills/om-code-review/SKILL.md`, katalog `.ai/skills/` dopisany do drzewa w `AGENTS.md`, dwa wnioski w `.ai/lessons.md`.
Decyzje/pułapki: format nadpisania skopiowany z open-mercato (plik czytany przez wspólny skill i stosowany na jego przepływie), ważność w skali blocker/major/minor/nit. Wymyślone dane i PII w logach mają poziom blocker. Dane w `data/company/pl.json` to wciąż wartości zastępcze (Warszawa), a `layout.tsx` ma literał `themeColor`; nie poprawiałem ich, bo to poza zakresem zadania, a reguły 3 i 5 je wychwycą.
Weryfikacja: `pnpm check` (Biome pomija `.md` i `.ai`); zmiana dotyczy tylko dokumentacji, więc build i E2E nie są potrzebne.
Do zrobienia: nic.
