---
starter_id: prototyp
project_name: dziennik-biegow
hints:
  language_family: js
  team_size: solo
  deployment_target: cloudflare-pages
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: best-effort
  path_taken: standard
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

Dziennik biegów to jeden ekran dla jednej biegaczki, a jej biegi mają zostać w przeglądarce telefonu, bez kont, bez serwera danych i bez płatnych usług. Taką aplikację udźwignie zwykła strona w HTML, CSS i JavaScripcie, bez frameworka i bez budowania, więc zostajemy przy technologii zaakceptowanego prototypu: strona z prototypu staje się szkieletem, a biegi trafiają do pamięci przeglądarki. Dwie reguły biznesowe (tempo na kilometr i suma tygodnia od poniedziałku do niedzieli) to czysty JavaScript, który testuje się poleceniem `node --test`. Wygląd z prototypu (ciemne tło, duże liczby, pomarańczowy akcent) jest napisany zwykłym CSS, więc osobna biblioteka wyglądu nie jest potrzebna.

## Narzędzia testów

- Testy logiki (tempo, suma tygodnia): Node.js 24 z wbudowanym `node --test`, bez dodatkowych pakietów.
- Testy ekranu w przeglądarce: Playwright w wersji 1.65.0 (pakiet projektu `@playwright/test` w tej samej wersji, klient w JavaScripcie), Chromium z kontenera projektu (obraz `factory-projekt:v1.65.0-1`, zbudowany z `mcr.microsoft.com/playwright:v1.65.0-noble@sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d`). Uruchamiany wprost w kontenerze projektu, bez `docker run` i bez roota.
- Kroki scenariusza pierwszej wersji (2 kroki, aplikacja mała) sprawdza w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. W obu sprawdza układ: bez przewijania w poziomie, elementy kroku widoczne i klikalne.

## Biblioteka wyglądu

Brak: ciemne tło, duże liczby i motyw z zaakceptowanego prototypu (`prototyp.html`, sha256 `3faea972b93b33a02c11966c8ff43f48e9cb14a67f16566937cd2d0f6f6ac8b5`) buduje się wprost zwykłym CSS ze zmiennymi kolorów, jak w samym prototypie.

## Usługi zewnętrzne

Brak: aplikacja nie korzysta z żadnej usługi z zewnątrz, nie ma kont ani kluczy; biegi nie wychodzą poza przeglądarkę telefonu.

## Wdrożenie

Strona statyczna bez serwera. Pole wdrożenia w nagłówku to tylko propozycja: hosting wybiera krok infrastruktura według podglądu gałęzi, ochrony podglądu i produkcji, wersji produkcyjnej zbudowanej bez włączenia, osobnej bazy podglądu (tu bez bazy) i darmowego zapasu.
