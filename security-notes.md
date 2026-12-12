# Bezpieczna praca z agentami

Publiczne podsumowanie audytu z 2026-12-12 dla rewizji `04073e3`. Obejmuje repozytorium i metadane GitHub. Zalecenia nie zmieniają konfiguracji.

## Wyniki

- Git ignoruje `.env` i `.env.*` także w `packages/app`. Wyjątek `!.env.example` pozwala śledzić szablon. Jedyny taki plik w indeksie to `packages/app/.env.example`. Deklaruje publiczny adres `SITE_URL`. Reguły Git nie ograniczają odczytu plików przez agenta.
- W dniu audytu API GitHub zwróciło zero sekretów repozytorium dla Actions, Dependabot i Codespaces oraz zero środowisk. Kontrola obejmowała wyłącznie metadane repozytorium. Nie obejmowała kont osobistych ani hostingu.
- Workflow `.github/workflows/ci.yml` deklaruje `contents: read` i nie odwołuje się do własnych sekretów. Zachować obecny zakres uprawnień tokenu GitHub Actions.

## Minimalne uprawnienia

| Zadanie | Zalecany dostęp |
| --- | --- |
| Audyt lub przegląd | Odczyt śledzonych plików i różnic, zapis raportu. Bez uruchamiania kodu z PR. |
| Implementacja w Claude Code lub Codex | Izolowane środowisko z zapisem w katalogu zadania i tymczasowym cache. Lokalne testy, build i localhost. Dostęp zewnętrzny tylko na czas zatwierdzonych operacji. |
| Orkiestracja przez CEZAR | Osobny worktree dla zadania. Podzadania z takim samym lub węższym zakresem praw. Osobna zgoda na publikację, wdrożenie i dostęp do poświadczeń. |

Worktree rozdziela zmiany w Git. Odczyt prywatnych plików i dostęp do sieci należy ograniczyć na poziomie środowiska wykonawczego. Nie przekazywać agentom prywatnego katalogu domowego ani gniazda SSH.

Do budowania i testów nie są wymagane serwery MCP ani dodatkowe skille. Do przeglądu można włączyć `om-code-review` z regułami w `.ai/skills/om-code-review/SKILL.md`.

Po wprowadzeniu ograniczeń sprawdzić na fikcyjnych danych, czy agent nie może odczytać ani zmienić pliku poza przydzielonym obszarem. Sprawdzić blokadę ruchu wychodzącego i uruchomić `pnpm verify` z przygotowanymi zależnościami.
