# Specyfikacje (SDD)

Tutaj przechowujemy specyfikacje w podejściu Spec-Driven Development. Zasady opisuje [AGENTS.md](../../AGENTS.md#2-specyfikacje-aispecs).

- `YYYY-MM-DD-slug.md` w tym katalogu to specyfikacje aktywne (`draft`, `approved`, `in-progress`).
- `implemented/` zawiera specyfikacje zrealizowane w całości (`implemented`).
- `archive/` zawiera specyfikacje porzucone lub zastąpione (`archived`).
- `capabilities/<capability>.md` przechowuje aktualne wymagania i scenariusze po zarchiwizowaniu delty z wdrożonej specyfikacji, razem z testami, które je utrwalają.

Pliki przenosisz poleceniem `git mv` i nigdy ich nie usuwasz.

## Szablon

```markdown
# <Tytuł>

Status: draft | approved | in-progress | implemented | archived
Utworzono: YYYY-MM-DD
Dziennik: .ai/runs/YYYY-MM-DD-slug.md (uzupełnij, gdy zadanie wystartuje)

## Kontekst i problem
Dlaczego to robimy i jaki problem rozwiązujemy.

## Cele
- …

## Poza zakresem
- …

## Wymagania
1. …

## Projekt rozwiązania
Architektura, przepływ danych, komponenty, decyzje.

## Kryteria akceptacji
- [ ] …

## Otwarte pytania
- …
```
