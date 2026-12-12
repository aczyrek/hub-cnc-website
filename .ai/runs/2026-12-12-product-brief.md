# Brief produktowy i analiza konkurencji HUB-CNC

Cele:
- Opisać produkt jednym zdaniem, kryteria sukcesu, zakres MVP, „na później” i listę „czego nie budujemy”.
- Przeanalizować trzy strony konkurencyjnych zakładów CNC z Podkarpacia.
- Wypisać niejasności, sprzeczności, ryzyka i pytania do właściciela.
Specyfikacja: [.ai/specs/2026-12-12-product-brief.md](../specs/2026-12-12-product-brief.md)
Status: done

---

### 2026-12-12
Zakres: szkic briefu produktowego (`Status: draft`) w `.ai/specs/2026-12-12-product-brief.md`; tylko dokumentacja, bez zmian w kodzie, więc `pnpm verify` nie był potrzebny.
Decyzje/pułapki: WebSearch i WebFetch zablokowane w trybie headless cezar, więc analizy konkurencji nie wykonano i nie wpisano firm z pamięci; zamiast tego rama oceny i hipotezy. Załączniki uznane za część MVP (cel biznesowy); wykryta sprzeczność „20 MB bez storage'u” a limit funkcji na Vercelu. Rozszerzono wniosek o zablokowanej sieci w `.ai/lessons.md`.
Do zrobienia: analiza 3 stron konkurencji w sesji z dostępem do sieci; odpowiedzi właściciela; akceptacja briefu przez użytkownika.

### 2026-12-12
Zakres: sekcja „Założenia prototypu” w briefie; pełny wypełniony arkusz założeń jest w artefaktach cezar (`hub-cnc-zalozenia-prototypu.md`), poza repo.
Decyzje/pułapki: na prośbę użytkownika przyjęto typowe dla branży dane jako założenia; kontakt, NIP i domena zostają placeholderami, żeby nie wymyślać cudzych danych. Konkurencja tylko jako archetypy, bez nazw firm.
Do zrobienia: potwierdzenie założeń u właściciela; analiza prawdziwych stron konkurencji; akceptacja briefu.

### 2026-12-12
Zakres: użytkownik zaakceptował brief i założenia prototypu; spec ma `Status: approved`, kryterium akceptacji zakresu MVP odhaczone.
Decyzje/pułapki: brief zostaje w `.ai/specs/` (nie `implemented/`), bo jest podstawą faz 2–3; potwierdzenie założeń u właściciela i analiza prawdziwych stron konkurencji przechodzą do kolejnych zadań.
Do zrobienia: nic
