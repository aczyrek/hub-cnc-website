# Testy jednostkowe modułów Next.js i kodu z efektami przy imporcie

Data: 2026-12-12
Kontekst: .ai/runs/2026-12-12-ci-checks.md (próg 100% pokrycia)

## Objawy
Przy progu 100% pokrycia trzeba było przetestować `env.ts` (czyta `process.env` przy imporcie), `getCompany` (błąd walidacji dla danych z importowanego JSON-a), gałąź `[param]` w `localizedPath` (żadna trasa nie ma jeszcze parametrów) oraz pliki `layout.tsx`, `page.tsx` i `not-found.tsx`.

## Przyczyna
Kod, który działa w czasie importu albo zależy od stałych danych modułu, nie da się wywołać z innym wejściem bez przeładowania modułu lub podmiany importu.

## Rozwiązanie
- `env.ts`: `vi.stubEnv(...)`, potem `vi.resetModules()` i dynamiczny `await import('./env')`; `vi.unstubAllEnvs()` w `afterEach`.
- Błędna treść: osobny plik testu z `vi.mock('../../data/company/pl.json', async (importOriginal) => …)` (mock działa na cały plik, więc nie mieszaj go z testami poprawnych danych).
- Logika nieosiągalna przez publiczne typy (parametry tras): wydziel czystą funkcję (`fillPathParams`) i testuj ją bezpośrednio.
- `layout.tsx`, `page.tsx`, `not-found.tsx` i komponenty z `next/link` renderują się w Vitest przez `renderToStaticMarkup` bez routera Next.js; import `./globals.css` Vitest pomija domyślnie. Root layout zwraca `<html lang="pl"><head></head><body…`.
- `server-only` w testach podmienia alias na pusty stub (`test/server-only-stub.ts`) w `vitest.config.ts` pakietu.
- Testy Playwright (`e2e/*.spec.ts`) mogą importować `@hub-cnc/core` bezpośrednio, więc listę stron do sprawdzenia bierz z `ROUTES`, a nie wpisuj ręcznie.

## Jak zapobiegać
Pisząc nowy kod, od razu projektuj go pod test: bez efektów przy imporcie poza `env.ts`, z czystymi funkcjami dla logiki, która nie jest jeszcze używana przez publiczne API. Nie dodawaj wykluczeń z pokrycia.
