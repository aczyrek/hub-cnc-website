# ZAP Automation Framework: kolejność filtrów i katalog raportu

Data: 2026-12-12
Kontekst: model zagrożeń i DAST w CI (.ai/runs/2026-12-12-threat-model.md)

## Objawy
Pierwsze uruchomienie planu `.zap/baseline.yaml` kończyło się błędem `Job report failed to generate report: NoSuchFileException`, a filtr alertów (`alertFilter`) umieszczony po skanie nie zmieniał poziomu ryzyka alertów.

## Przyczyna
Job `report` nie tworzy katalogu `reportDir`. Filtry z `alertFilter` są globalne i działają tylko na alerty zgłoszone po uruchomieniu tego joba.

## Rozwiązanie
`alertFilter` jako pierwszy job planu, `mkdir -p` katalogu raportu przed uruchomieniem ZAP (w CI dodatkowo `chmod a+w`, bo obraz działa jako użytkownik `zap`). Bramkę ustawia job `exitStatus` (`errorLevel: Low`, `warnExitValue: 0`).

## Jak zapobiegać
Po każdej zmianie planu uruchom go lokalnie (`zap.sh -cmd -autorun`) na stronie i raz na serwerze bez nagłówków (`python3 -m http.server`): pierwszy przebieg ma dać kod 0, drugi kod 1. Bez kontroli negatywnej nie wiadomo, czy bramka w ogóle działa.
