# Zgodność zmian

- Publiczne adresy z ROUTES, wersje językowe i kanoniczne URL muszą pozostać osiągalne. Przy zmianie adresu dodaj trwałe przekierowanie i test starego URL.
- Usunięcie eksportu pakietu, zmiana wymaganych propsów lub wyniku zapytania wymaga migracji wszystkich odbiorców i testów typów. Dla niezależnych odbiorców zachowaj poprzednie API na czas migracji.
- Zaostrzenie schematu treści, zmiana SITE_URL lub dodanie wymaganej zmiennej może przerwać build. Migruj dane wraz ze schematem, zaktualizuj .env.example bez wartości i opisz kolejność wdrożenia.
- Zmiana skryptów pnpm, nazw wymaganych jobów, formatu konfiguracji agentów lub etykiet wymaga sprawdzenia workflow i narzędzi korzystających z dotychczasowych nazw. Zapewnij alias albo skoordynuj przełączenie odbiorców.

W PR opisz wpływ, sposób migracji, testy i możliwość wycofania zmiany. Projekt korzysta z prywatnych pakietów monorepo. Zmiany wewnętrzne wdrażaj razem z ich odbiorcami.
