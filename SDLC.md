# Od zadania do scalenia

Autor określa zakres według AGENTS.md, zapisuje plan w .ai/runs i otwiera szkic PR do ai-workflow-structure. Po wdrożeniu podaje wyniki kontroli i oznacza PR jako gotowy. Recenzent sprawdza aktualny commit według CODE_REVIEW.md. Decyzja o scaleniu należy do opiekuna projektu.

## Etykiety i QA

PR ma jeden stan procesu, jeden priorytet priority-* i jedno ryzyko risk-*. Kategorie opisują zakres zmian. Zaczynamy od review. Poprawki przechodzą przez changes-requested i wracają do review. Stan blocked sygnalizuje zależność, a do-not-merge blokuje scalenie.

Zmiany widoczne dla użytkownika wymagają needs-qa. Po przeglądzie przechodzą do qa. Tester podaje commit, środowisko, kroki i wynik. Błąd oznacza qa-failed i ponowną weryfikację po poprawce. Sukces oznacza qa-approved. Samodzielną weryfikację oznaczamy także qa-self-verified. Przy małym ryzyku można uzasadnić skip-qa. Nie łączymy go z needs-qa. Po pozytywnym przeglądzie i wymaganym QA PR trafia do merge-queue. Przed scaleniem muszą przejść wymagane kontrole bieżącego commita.

## Praca agentów

Przed zmianami sprawdź właściciela i zajmij zadanie etykietą in-progress. Nie przejmuj aktywnej pracy. Po zakończeniu opublikuj wynik i zwolnij blokadę także przy błędzie. Po zatrzymaniu agenta człowiek może oznaczyć porzuconą blokadę claim-reset. Samo oczekiwanie na CI oznaczaj ci-monitoring i usuń je po zakończeniu obserwacji. Publikacja podsumowania nie wymaga czekania na CI.

Tylko człowiek zleca automatyczną naprawę przez cez-autofix lub scalenie przez automerge. Etykiety są sygnałami dla osobno uruchamianych narzędzi. Przy automerge-blocked człowiek rozstrzyga przeszkodę. Sygnały przeglądu, QA i CI dotyczą konkretnego commita.

## Kontrole

Uruchom pnpm verify po instalacji Chromium. Następnie wykonaj pnpm run --if-present check:design-tokens i pnpm run --if-present test:storybook. Opcja --if-present pozwala sprawdzać gałęzie sprzed dodania tych skryptów. Błąd istniejącego skryptu zatrzymuje proces. Aktualizuj zasady i .ai/agentic.config.json razem w jednym PR.
