# Model zagrożeń, weryfikacja przez API i skany SAST/DAST w CI

Cele:
- Model zagrożeń formularza zapytania i uploadu z diagramem w `docs/security/threat-model.md`.
- Trzy najpoważniejsze zagrożenia sprawdzone przez API (kontrola pozytywna, atak, stan po próbie), potwierdzone znaleziska zamienione w testy.
- SAST i podstawowy DAST w CI oraz lista tego, czego skany nie sprawdzają.
Specyfikacja: brak (zadanie od użytkownika; wymagania W1–W8 dopisane do [E04](../specs/2026-12-12-e04-inquiry.md))
Status: done

---

### 2026-12-12
Zakres: `docs/security/threat-model.md` (T1–T6, top 3: T5, T2, T6), bazowa CSP w `next.config.ts` (funkcja fazy, `'unsafe-eval'` tylko w dev), `e2e/security.spec.ts`, zadania `sast` (Semgrep) i `dast` (ZAP, `.zap/baseline.yaml`), akcje przypięte do SHA, odnośnik W1–W8 w E04.
Decyzje/pułapki: E04 nie jest wdrożony, więc T5/T2 sprawdzone na mechanizmie Server Actions (brak powierzchni, test-strażnik). Potwierdzone: F1 CSP (naprawione), F2 308 bez nagłówków (Next, zaakceptowane, `test.fail`), F3 tagi akcji (naprawione). Semgrep i ZAP bez nowych zależności npm (obrazy przypięte po digest). Wnioski: Next a nagłówki przekierowań, Playwright `//host`, ZAP AF, `next dev` tworzy `packages/app/AGENTS.md` (usunięty, poza zakresem).
Weryfikacja: `pnpm check` OK, `pnpm test` 46/46, `pnpm build` OK, `pnpm test:e2e` 54/54, `next dev` ma `'unsafe-eval'`, build nie. Semgrep lokalnie 0 znalezisk (wcześniej 4), ZAP 0 High/Medium/Low, kontrola negatywna ZAP kod 1. Zadań `sast` i `dast` nie uruchomiono w GitHub Actions (brak Dockera lokalnie; ZAP z paczki Java, Semgrep przez uvx).
Do zrobienia: nic (wymagania W1–W8 realizuje E04).

### 2026-12-12
Zakres: wersjonowanie `packages/app/AGENTS.md` generowanego przez `next dev` (decyzja użytkownika), aktualizacja wniosku w `.ai/lessons.md`.
Decyzje/pułapki: plik odtworzony przez krótkie uruchomienie `next dev`, treść bez zmian względem generatora. Rebase na `ai-workflow-structure` po scaleniu PR #23 (E02), potem `pnpm check` OK, `pnpm test` 50/50, build OK, `pnpm test:e2e` 56/56, ZAP 0 Low/Medium/High. PR na `ai-workflow-structure` zgodnie z `.ai/agentic.config.json`.
Do zrobienia: nic.
