# Instalator projektu `npm run setup`

Cele:
- Jedno idempotentne polecenie `npm run setup`: zależności, `packages/app/.env` z `.env.example`, build (zgłoszenie #7).
- `README.md` opisuje instalator, a kroki ręczne zostają jako alternatywa.
Specyfikacja: [.ai/specs/implemented/2026-12-12-setup-installer.md](../specs/implemented/2026-12-12-setup-installer.md)
Status: done

---

### 2026-12-12
Zakres: specyfikacja `.ai/specs/2026-12-12-setup-installer.md` (osobny PR, tylko projekt) i ten dziennik.
Decyzje/pułapki: specyfikację napisał agent autonomicznie w ramach `om-auto-fix-issue 7`, bez osobnej akceptacji (odstępstwo od AGENTS.md p. 2 na polecenie użytkownika); nazwa `setup` mimo kolizji z wbudowanym `pnpm setup`, świeżość instalacji po `node_modules/.pnpm/lock.yaml`, buildu po czasach modyfikacji `BUILD_ID`. Brak `.ai/agentic.config.json`, więc `om-setup-agent-pipeline` nie był uruchamiany.
Weryfikacja: tylko dokumentacja, bez buildu.
Do zrobienia: implementacja w osobnym PR-ze.

### 2026-12-12
Zakres: poprawka specyfikacji po pierwszych uruchomieniach: świeżość instalacji oceniana po hashu wejść zapisanym w `node_modules/.hub-cnc-setup-install` i shim `pnpm` na `PATH`.
Decyzje/pułapki: w pnpm 12 `node_modules/.pnpm/lock.yaml` ma inną postać niż `pnpm-lock.yaml`, a instalacja bez zmian nie odświeża `.modules.yaml`, więc ani porównanie treści, ani czasy modyfikacji nie działają; root `build` woła `pnpm`, więc bez shima pada z `pnpm: command not found`.
Weryfikacja: tylko dokumentacja.
Do zrobienia: implementacja w osobnym PR-ze.

### 2026-12-12
Zakres: implementacja: `scripts/setup.mjs`, `scripts/lib/setup.mjs` z testami, skrypt `setup` w `package.json`, projekt `scripts` i `coverage.include` w `vitest.config.ts`, `README.md` (instalator i kroki ręczne), `AGENTS.md`, wniosek w `.ai/lessons.md`; specyfikacja ustawiona na `implemented` i przeniesiona.
Decyzje/pułapki: build jest sprawdzany po czasach modyfikacji, z pominięciem `next-env.d.ts`, `*.tsbuildinfo` i `.DS_Store`, bo `next dev` przepisuje `next-env.d.ts` i bez tego każde `setup` po `dev` budowało od nowa; root skrypty (`dev`, `build`) wołają `pnpm`, więc instalator używa shima, a README każe raz uruchomić `corepack enable` przed `pnpm dev`.
Weryfikacja: świeży worktree (bez `node_modules`, `.env`, `.next`), `npm run setup` daje kod 0, drugie uruchomienie pomija 3 kroki; z `--force` `.env` pozostaje bez zmian; `touch` pliku w `packages/core/src` wywołuje build; `pnpm run setup` działa; `pnpm dev` zwraca HTTP 200 (pnpm w `PATH`); `pnpm verify` przechodzi (lint, typecheck, 63 testy, 100% pokrycia, build, prerender, 18 testów E2E). Windows (`pnpm.cmd`, `shell: true`) nie był sprawdzony.
Do zrobienia: nic.
