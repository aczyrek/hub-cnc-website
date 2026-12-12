# Changelog

Wszystkie istotne zmiany w hub-cnc-website. Format według [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), wersje według [Semantic Versioning](https://semver.org/lang/pl/).

Zmiany dopisuj w sekcji `[Unreleased]` w tym samym PR, który je wprowadza. Workflow `Release` przenosi tę sekcję pod nowy numer wersji i publikuje ją jako opis GitHub Release (zobacz [README.md](README.md#wydania)).

## [Unreleased]

### Dodane
- Monorepo pnpm na Next.js (App Router) z pakietami `core`, `content`, `ui` i `app`.
- Strona główna z ofertą, zakresem w liczbach i kontaktem; katalog oferty ze szczegółami usług; strona Toczenie CNC.
- Wspólna nawigacja, stopka i metadane SEO, `sitemap.xml` i `robots.txt`.
- Testy E2E i dostępności (Playwright + axe), testy dostępności Storybooka i kontrola tokenów projektowych w CI.
- Bazowa polityka CSP, model zagrożeń oraz skany SAST (Semgrep) i DAST (ZAP) w CI.
- Ręcznie uruchamiany workflow `Release`: wybór wersji, podbicie `package.json`, tag `vX.Y.Z` i GitHub Release z wpisem z changeloga.

[Unreleased]: https://github.com/aczyrek/hub-cnc-website/commits/HEAD
