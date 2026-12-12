# Instalator projektu `npm run setup`

Cele:
- Jedno idempotentne polecenie `npm run setup`: zależności, `packages/app/.env` z `.env.example`, build (zgłoszenie #7).
- `README.md` opisuje instalator, a kroki ręczne zostają jako alternatywa.
Specyfikacja: [.ai/specs/2026-12-12-setup-installer.md](../specs/2026-12-12-setup-installer.md)
Status: in-progress

---

### 2026-12-12
Zakres: specyfikacja `.ai/specs/2026-12-12-setup-installer.md` (osobny PR, tylko projekt) i ten dziennik.
Decyzje/pułapki: specyfikację napisał agent autonomicznie w ramach `om-auto-fix-issue 7`, bez osobnej akceptacji (odstępstwo od AGENTS.md p. 2 na polecenie użytkownika); nazwa `setup` mimo kolizji z wbudowanym `pnpm setup`, świeżość instalacji po `node_modules/.pnpm/lock.yaml`, buildu po czasach modyfikacji `BUILD_ID`. Brak `.ai/agentic.config.json`, więc `om-setup-agent-pipeline` nie był uruchamiany.
Weryfikacja: tylko dokumentacja, bez buildu.
Do zrobienia: implementacja w osobnym PR-ze.
