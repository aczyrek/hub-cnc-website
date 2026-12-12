# Przegląd zmian HUB-CNC

Porównaj bieżący commit z bazą PR. Sprawdź zakres względem specyfikacji i dziennika, zgodność z BACKWARD_COMPATIBILITY.md oraz wyniki kontroli z SDLC.md.

- Pilnuj granic core, content, ui i app, walidacji Zod oraz izolacji kodu serwerowego. Zależności przypinaj do dokładnych wersji. Sprawdź uprawnienia CI i ryzyko ujawnienia danych w logach.
- Sprawdź ścieżki localizedPath, tłumaczenia, metadane, hierarchię nagłówków i zgodność danych strukturalnych z treścią. Zweryfikuj tokeny, kontrast, fokus, klawiaturę i axe na desktopie oraz przy 390×844.
- Przy formularzach sprawdź walidację po stronie serwera, obsługę błędów i ochronę danych osobowych. Przy poprawkach oczekuj testu regresji.

Dla każdego problemu podaj plik, linię, skutek, sposób odtworzenia i propozycję poprawki. Użyj skali blocker, major, minor, nit. Blokery i nierozwiązane istotne błędy wymagają zmian. Wymień też ograniczenia weryfikacji i ponów przegląd po poprawkach.
