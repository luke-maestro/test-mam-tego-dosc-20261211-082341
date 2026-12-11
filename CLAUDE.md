Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-12da6vtn/grupa-1/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-12da6vtn/grupa-1/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Wygląd

brak

## Uruchomienie lokalne

`npm start`

Sprawdza Node.js 24 (mise.toml; bez niego wypisuje `mise install`) i uruchamia stronę z `public/`. Aplikacja nie ma usług lokalnych, bazy ani plików z dostępami, więc nic więcej nie startuje. Port bierze ze zmiennej środowiska PORT (domyślnie 4173), adres ze zmiennej HOST (domyślnie tylko 127.0.0.1). Gdy port jest zajęty, wypisuje, kto go trzyma, polecenie, które go zwalnia, i gotowe polecenie na wolnym porcie.

## Testy w CI

Testy strony w przeglądarce (Playwright 1.65.0, Chromium z PLAYWRIGHT_BROWSERS_PATH, w rozdzielczościach 1280×800 i 390×844) uruchamia osobne polecenie; samo instaluje zależności z package-lock.json i samo uruchamia serwer strony na porcie z TEST_PORT (domyślnie 4173):

`npm run test:ci`

## Usługi testów

brak (testy nie potrzebują bazy ani żadnej usługi lokalnej)

## Verify

Run `npm run verify` before every commit that changes a file outside `context/`; a commit of only files in `context/` runs no check. When the command installs the dependencies and the commit does not change the lock file of the dependencies, run only its part without the install. It runs lint, typecheck, tests and a secret scan of the git history and exits non-zero if anything fails.

Last passing run (2026-12-11):

```
ℹ fail 0
INF no leaks found
```
