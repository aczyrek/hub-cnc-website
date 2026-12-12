# AGENTS.md

Instrukcje dla agentów AI (Claude Code, Codex, Cursor, Copilot i innych) pracujących w repozytorium **hub-cnc-website**. Opis projektu jest w [README.md](README.md).

Zasady z tego pliku są **obowiązkowe**. Jeśli polecenie użytkownika jest z nimi sprzeczne, wykonaj polecenie użytkownika i odnotuj odstępstwo w dzienniku zadania (`.ai/runs/`).

## Struktura katalogu `.ai/`

```
.ai/
├── specs/                    # specyfikacje SDD (Spec-Driven Development)
│   ├── YYYY-MM-DD-slug.md    # specyfikacje aktywne: szkic, w akceptacji, w realizacji
│   ├── implemented/          # specyfikacje w pełni zrealizowane
│   └── archive/              # specyfikacje porzucone lub zastąpione innymi
├── runs/                     # dzienniki zadań wykonywanych z AI
│   └── YYYY-MM-DD-slug.md    # jeden plik na zadanie
├── lessons.md                # indeks wniosków, krótko, po jednej linii na wniosek
└── lessons/                  # szczegółowe opisy wniosków
    └── YYYY-MM-DD-slug.md
```

`.ai/cezar/` należy do narzędzia cezar i ma własny `.gitignore`. Nie edytuj go i nie umieszczaj w nim swoich plików.

### Konwencja nazw

- Wszystkie pliki w `specs/`, `runs/` i `lessons/` nazywaj według wzoru `YYYY-MM-DD-slug.md`.
- `YYYY-MM-DD` to data utworzenia pliku. Nie zmieniaj jej, nawet gdy plik jest później aktualizowany.
- `slug` zapisuj małymi literami, po angielsku lub bez polskich znaków, z wyrazami oddzielonymi myślnikami, np. `2026-12-12-contact-form.md`.
- Dziennik zadania realizującego specyfikację ma ten sam slug co specyfikacja, np. specyfikacja `.ai/specs/2026-12-12-contact-form.md` i dziennik `.ai/runs/2026-12-14-contact-form.md`.

## Obowiązkowy przebieg pracy

### 1. Zanim zaczniesz

1. Przeczytaj `.ai/lessons.md`. Jeśli któryś wniosek dotyczy Twojego zadania, otwórz jego szczegółowy opis w `.ai/lessons/`.
2. Sprawdź, czy zadanie ma specyfikację w `.ai/specs/`. Jeśli ma, pracuj zgodnie z nią.
3. Sprawdź, czy w `.ai/runs/` jest już dziennik tego zadania. Jeśli jest, to **wznawiasz zadanie**: przeczytaj cały dziennik, ustal z ostatniego wpisu, co zostało do zrobienia, i dopisuj kolejne wpisy w tym samym pliku. Nie twórz nowego dziennika dla wznowionego zadania.
4. **Złożone zadanie zaczynaj od planu.** Złożone zadanie to takie, które dotyczy kilku plików, wymaga decyzji projektowej albo nie wiesz od razu, jak je wykonać. Zanim zaczniesz edytować pliki, przygotuj plan: kroki, pliki do zmiany i sposób weryfikacji. Użyj trybu planowania, jeśli Twoje narzędzie go ma. Jeśli zadanie ma specyfikację, plan wynika z niej. Jeśli nie ma, przedstaw plan użytkownikowi. Gdy implementacja idzie inaczej, niż zakładałeś, przerwij ją i przygotuj nowy plan, zamiast łatać kolejne problemy.

### 2. Specyfikacje (`.ai/specs/`)

- Nowa funkcja lub większa zmiana zaczyna się od specyfikacji w `.ai/specs/YYYY-MM-DD-slug.md`. Implementację zaczynasz dopiero, gdy użytkownik zaakceptuje specyfikację. Drobne poprawki, takie jak literówka czy zmiana jednej linii, nie wymagają specyfikacji.
- Specyfikacja ma na górze nagłówek ze statusem. Szablon jest w [.ai/specs/README.md](.ai/specs/README.md).
- Gdy zadanie zrealizuje specyfikację w całości, ustaw w niej `Status: implemented` i przenieś ją poleceniem `git mv` do `.ai/specs/implemented/` w tym samym commicie.
- Specyfikację porzuconą lub zastąpioną inną oznacz `Status: archived`, dopisz powód i odnośnik do specyfikacji, która ją zastępuje, a potem przenieś ją do `.ai/specs/archive/`.
- Nie usuwaj specyfikacji. Pliki tylko przenosisz.
- Jeśli w trakcie implementacji okaże się, że specyfikacja wymaga zmian, zaktualizuj ją w tym samym commicie i zapisz tę decyzję w dzienniku.

### 3. Dzienniki zadań (`.ai/runs/`)

Każde zadanie wykonywane z AI, które kończy się choć jednym commitem, ma **dokładnie jeden** dziennik `.ai/runs/YYYY-MM-DD-slug.md`.

- **Utworzenie:** dziennik powstaje przy pierwszym commicie zadania i wchodzi do tego commita. Data w nazwie pliku to data pierwszego commita.
- **Nagłówek:** na górze pliku jest stały nagłówek z celami zadania, odnośnikiem do specyfikacji (albo `brak`) i linią `Status: in-progress` lub `Status: done`. Poza zmianą statusu i ewentualnym doprecyzowaniem celów nagłówka nie edytujesz.
- **Wpis przy każdym commicie:** przed każdym commitem dopisz **na końcu pliku** wpis o długości 2–5 linii. Wpis zawiera:
  - datę,
  - zakres commita,
  - podjęte decyzje lub napotkane pułapki,
  - to, co zostało do zrobienia.
- **Ten sam commit:** dopisany wpis dodajesz do indeksu (`git add .ai/runs/<plik>`) razem z resztą zmian. Commit bez aktualizacji dziennika jest błędem. Jeśli go popełnisz, popraw to w następnym commicie.
- **Tylko dopisywanie:** wcześniejszych wpisów nie edytujesz i nie usuwasz.
- **Zakończenie:** w ostatnim commicie zadania zmień status na `Status: done`, a w ostatnim wpisie w punkcie „Do zrobienia” napisz `nic`.
- **Wznowienie:** zobacz punkt 1.3.

Szablon dziennika jest w [.ai/runs/README.md](.ai/runs/README.md).

### 4. Wnioski (`.ai/lessons.md`, `.ai/lessons/`)

Zapisuj wniosek zawsze, gdy dowiesz się czegoś, co oszczędzi czas kolejnemu agentowi lub człowiekowi. **Po każdej poprawce od użytkownika** zapisz wniosek od razu, w trakcie tego samego zadania. Sformułuj go jako regułę, która zapobiegnie powtórzeniu błędu, a nie jako opis zdarzenia. Jeśli reguła dotyczy całego sposobu pracy, a nie jednego przypadku, zaproponuj jej dopisanie do `AGENTS.md`. Przykłady sytuacji, w których zapisujesz wniosek:

- naprawiłeś błąd, którego przyczyna nie była oczywista,
- trafiłeś na pułapkę w narzędziu, bibliotece, konfiguracji lub środowisku,
- użytkownik Cię poprawił albo doprecyzował, jak należy pracować,
- znalazłeś lepszy sposób na powtarzalną czynność.

Jak zapisywać:

1. Dopisz jedną linię do `.ai/lessons.md` w odpowiedniej sekcji: `- YYYY-MM-DD — <wniosek w jednym zdaniu> ([szczegóły](lessons/YYYY-MM-DD-slug.md))`. Odnośnik dodajesz tylko wtedy, gdy istnieje szczegółowy opis.
2. Jeśli wniosek wymaga kontekstu, takiego jak objawy, przyczyna, rozwiązanie czy sposób zapobiegania, opisz go w `.ai/lessons/YYYY-MM-DD-slug.md` według szablonu z [.ai/lessons/README.md](.ai/lessons/README.md).
3. Zanim dopiszesz wniosek, sprawdź, czy podobny już nie istnieje. Jeśli istnieje, zaktualizuj go zamiast dublować. Wniosek, który okazał się błędny, usuń lub popraw.
4. Wniosek trafia do tego samego commita co zmiana, która go uzasadnia. Odnotuj go też we wpisie w dzienniku.

### 5. Weryfikacja zmian

Nie uznawaj zadania za skończone, dopóki nie sprawdzisz, czy zmiana działa.

- Uruchom wszystkie dostępne kontrole: build, testy, linter. Gdy zmiana dotyczy strony, otwórz ją w przeglądarce i sprawdź zmieniony fragment, w tym formularz kontaktowy i widok mobilny. Wynik kontroli zapisz we wpisie w dzienniku.
- Jeśli czegoś nie dało się sprawdzić, napisz to wprost w podsumowaniu dla użytkownika i w dzienniku. Nie twierdź, że coś działa, jeśli tego nie sprawdziłeś.
- Przejrzyj własny diff tak, jakby przygotował go ktoś inny. Jeśli poprawka wyszła zawiła albo doraźna, napisz ją od nowa, korzystając z tego, co już wiesz, zanim zrobisz commit.

## Dobre praktyki

- **Błędy naprawiaj samodzielnie.** Gdy dostaniesz zgłoszenie błędu, nieprzechodzący test albo log, sam ustal przyczynę i ją napraw. Pytaj użytkownika tylko o decyzje, których nie da się wyprowadzić z kodu, specyfikacji ani wniosków.
- **Niezależne zadania wykonuj równolegle.** Każde zadanie wykonuj w osobnym worktree lub osobnej gałęzi. Równoległe zadania nie mogą zmieniać tych samych plików.
- **Szerokie przeszukiwanie oddawaj podagentom**, jeśli narzędzie je ma, na przykład przegląd wielu plików albo dokumentacji. Dzięki temu w kontekście głównej sesji zostają tylko wnioski.
- **Powtarzalne czynności automatyzuj.** Jeśli robisz coś po raz kolejny, zaproponuj skrypt lub polecenie zapisane w repozytorium i opisz je tutaj albo w `README.md`.

## Lista kontrolna przed każdym commitem

- [ ] Zmiana jest zweryfikowana (punkt 5), a wynik weryfikacji jest zapisany w dzienniku.
- [ ] Dziennik `.ai/runs/YYYY-MM-DD-slug.md` istnieje. Jeśli to pierwszy commit zadania, właśnie go utworzyłeś.
- [ ] Na końcu dziennika jest nowy wpis o długości 2–5 linii: data, zakres, decyzje lub pułapki, co zostało.
- [ ] Status w nagłówku dziennika jest aktualny.
- [ ] Jeśli zmieniła się specyfikacja lub jej status, plik jest zaktualizowany lub przeniesiony.
- [ ] Jeśli pojawił się wniosek, jest dopisany do `.ai/lessons.md` lub `.ai/lessons/`.
- [ ] Wszystkie powyższe pliki są w indeksie gita razem ze zmianami w kodzie.
