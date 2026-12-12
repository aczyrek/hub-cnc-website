# Konfiguracja procesu PR
Cele: połączyć GitHub i Playwright z kontrolami monorepo i opisać zasady QA.
Specyfikacja: brak
Status: done

## Zakres i plan
1. Dodać konfigurację, deskryptory i katalogi robocze.
2. Udokumentować proces, przegląd i zgodność oraz zweryfikować konfigurację.
Poza zakresem pozostają zmiany aplikacji, włączanie automatyzacji i scalanie PR-ów.

## Ryzyka
Skrypty z PR #16 mogą jeszcze nie istnieć. Uruchamiać je przez pnpm run --if-present.

### 2026-12-12
Plan i wydzielenie konfiguracji do osobnego PR zgodnie z wyborem użytkownika.
Sprawdzono czystą bazę 3890f8a i brak kolizji z innymi PR-ami.
Do zrobienia: konfiguracja, dokumentacja i walidacja.

## Progress
PR: #17

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Konfiguracja

- [x] 1.1 Dodać konfigurację i deskryptory — eb5bd64
- [x] 1.2 Udokumentować i sprawdzić proces — eb5bd64

### 2026-12-12
Dodano konfigurację, deskryptory GitHub i Playwright, dokumentację i wykluczenia danych QA.
Sprawdzono etykiety, format JSON, git check-ignore oraz pnpm verify (16 E2E). Skrypty #16 sprawdzono na jego gałęzi.
Do zrobienia: odnotować wykonanie planu.

### 2026-12-12
Powiązano kroki z commitem i PR #17. Sprawdzono zakres względem bazy i brak zmian aplikacji.
Do zrobienia: nic.
