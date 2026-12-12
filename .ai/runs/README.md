# Dzienniki zadań

Każde zadanie wykonywane z AI ma jeden dziennik `YYYY-MM-DD-slug.md`. Plik powstaje przy pierwszym commicie zadania, a przy każdym kolejnym commicie dopisujesz na jego końcu wpis o długości 2–5 linii, który wchodzi do tego samego commita. Pełne zasady są w [AGENTS.md](../../AGENTS.md#3-dzienniki-zadań-airuns).

## Szablon

```markdown
# <Tytuł zadania>

Cele:
- …
Specyfikacja: [.ai/specs/YYYY-MM-DD-slug.md](../specs/YYYY-MM-DD-slug.md) | brak
Status: in-progress

---

### YYYY-MM-DD
Zakres: co obejmuje ten commit.
Decyzje/pułapki: co postanowiono i na co uważać.
Do zrobienia: co zostało, albo „nic”.
```

Wpisy dopisujesz pod linią `---`, w kolejności chronologicznej, czyli najnowszy na końcu.
