# Workflow cezara hub-cnc-feature

Cele:
- Zapisać graf `.ai/cezar/workflows/hub-cnc-feature.yaml` (implementacja, checki jak w CI, review om-code-review, draft PR, czekanie na CI), do wyboru przy nowym zadaniu w sekcji Workflows.
- Sprawdzić nazwy portów bloków GitHuba i przejść graf symulacją przed użyciem.
Specyfikacja: brak
Status: done

---

### 2026-12-12
Zakres: nowy `.ai/cezar/workflows/hub-cnc-feature.yaml` i wniosek o portach bloków GitHuba. Odstępstwo od AGENTS.md (nie edytować `.ai/cezar/`) na polecenie użytkownika; `workflows/` nie jest w `.ai/cezar/.gitignore`, więc plik jest wersjonowany.
Decyzje: porty z kodu cezara (`github.draft-pr` → `created`, `github.wait-ci` → `green`/`red`/`timeout`); checki to kroki z `ci.yml` przez `corepack pnpm`; osobne pętle dla review (`address` → checki) i dla czerwonego CI (`ci-fix`), wyjścia awaryjne do `end: failed`.
Weryfikacja: `workflowGraphFileSchema` + `graphIssues` z cezara bez błędów; symulacja `enterGraph`/`advance` 9 ścieżek (sukces, poprawki checków, review, CI, wyczerpane pętle, timeout) kończy się zgodnie z oczekiwaniem. Oryginalny YAML z zadania nie przechodzi walidacji (`pr.done`, `ci.pass`). Przycisku Simulate w GUI nie użyto (sesja headless); `pnpm check` niepotrzebne, bo zmiana nie dotyka kodu.
Do zrobienia: nic (E01–E05 realizuje się osobnymi zadaniami na tym workflowie).
