# System wizualny HUB-CNC

Cele: tokeny i fonty, biblioteka komponentów, Storybook z dostępnością i egzekwowanie skali w CI.
Specyfikacja: [System wizualny](../specs/implemented/2026-12-12-hub-cnc-design-system.md)
Status: done

---

### 2026-12-12
Zakres: tokeny, migracja klas aplikacji, 11 komponentów, 42 przykłady, skaner i CI. Fontsource zapewnia oba kroje bez Next w Storybooku, addon-docs pokazuje dokumentację, a Tailwind i PostCSS kompilują te same style w ui i app.
Decyzje: na planszy jest tylko błąd formatu, więc pozostałe cztery teksty oznaczono jako przykłady w POSTEP i specyfikacji. Zapisano wniosek o DragEvent i getterze files.
Weryfikacja: pnpm verify (Biome, typy, 14 testów skryptów, 50 Vitest, build, 56 E2E), skaner, 84 testy Storybooka z axe, build Storybooka i actionlint przeszły lokalnie. Sprawdzono desktop i telefon, pola w Storybooku, w aplikacji brak formularza kontaktowego. Zdalne CI po publikacji.
Do zrobienia: nic.
