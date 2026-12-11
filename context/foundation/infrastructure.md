---
project: dziennik-biegow
researched_at: 2026-12-11
recommended_platform: Cloudflare Workers ze statycznymi plikami (Workers Static Assets), publikowane workflow GitHub Actions po wysłaniu na gałąź główną
---

## Recommendation

**Run on Cloudflare Workers with static assets (free plan), published by a GitHub Actions workflow that runs only on a push to the main branch.**

Aplikacja to jedna statyczna strona (HTML, CSS, JavaScript bez budowania), a biegi zostają w przeglądarce telefonu, więc po stronie hostingu nie ma żadnych danych, bazy ani kont. Cloudflare serwuje statyczne pliki za darmo i bez limitu żądań, ma wersje z adresem podglądu (preview URL), które da się zamknąć logowaniem, i jednym poleceniem (`wrangler`) wdraża z CI. Cloudflare kieruje nowe projekty do Workers ze statycznymi plikami, a Pages dalej działa (propozycja `cloudflare-pages` z `tech-stack.md` była tylko podpowiedzią); wybieram Workers, żeby nie zaczynać na produkcie wygaszanym na rzecz drugiego (stan na 2026-12-11, nie znalazłem oficjalnej daty końca Pages).

Serwer Factory (prywatny adres Tailscale) nie jest hostingiem produkcji: daje adres tylko w prywatnej sieci, więc biegaczka nie otworzyłaby go na telefonie poza nią. Służy tylko do podglądu w trakcie budowy.

**Cost:** 0 zł miesięcznie przy tej skali (jedna biegaczka, ok. 4 wpisy tygodniowo): żądania do statycznych plików są darmowe i bez limitu, bez dodatkowego kosztu za przechowywanie (źródło niżej). Potrzebne konto: Cloudflare (darmowy plan, bez karty) i konto GitHub, które już jest. Płatny plan nie jest potrzebny; gdy właściciel odmówi płatnego planu, darmowy zapas wystarcza (patrz kryteria).

## Hosting criteria

- **Podgląd gałęzi i to, kto go otworzy**: Cloudflare Workers daje adres podglądu dla wersji wgranej poleceniem `wrangler versions upload` (bez wdrożenia na produkcję); adres jest domyślnie publiczny, więc otworzy go każdy, kto go zna, dopóki podglądów nie zamknie ochrona. W tej aplikacji Factory nie publikuje podglądów gałęzi w Cloudflare (wymaganie wersji próbnej: publikuje tylko workflow po wysłaniu gałęzi głównej, bez integracji usługi z repo); podgląd w trakcie budowy ogląda właściciel przez prywatną sieć Tailscale. Możliwość podglądu gałęzi w Cloudflare zostaje na później, gdy będzie potrzebna. · source: https://developers.cloudflare.com/workers/versions-and-deployments/preview-urls/
- **Ochrona podglądu i produkcji**: podglądy można zamknąć Cloudflare Access (jedna polityka „Cloudflare Workers Preview URLs” dla wszystkich podglądów konta; jednym kliknięciem „Enable Cloudflare Access” także dla adresu workers.dev). Wymaga włączenia Zero Trust na koncie; nie sprawdziłem w tej sesji limitu użytkowników Access na darmowym planie, więc nie zakładam go. Produkcja ma być otwarta bez logowania („Bez kont i bez logowania”), a na serwerze nie ma żadnych biegów (zostają w telefonie), więc publiczny adres niczego nie ujawnia poza kodem strony. · source: https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- **Wersja produkcyjna zbudowana bez włączenia**: tak. `wrangler versions upload` tworzy wersję, która nie dostaje ruchu produkcyjnego, a `wrangler deploy` (tylko w workflow na gałęzi głównej) włącza ją; dla tej aplikacji bez kroku budowania wersja to po prostu wgrane pliki. Cofnięcie do poprzedniej wersji: `wrangler rollback` (wersja zawiera pliki statyczne; limit 100 wersji do cofnięcia). · source: https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/
- **Osobna baza podglądu**: nie dotyczy, aplikacja jest bez bazy i bez żadnych danych po stronie serwera; podgląd i produkcja nie dzielą żadnych danych (biegi są w pamięci przeglądarki, a pamięć jest osobna dla każdego adresu strony). · source: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations
- **Darmowy zapas, gdy właściciel odmówi płatnego planu**: starcza. Żądania do statycznych plików są darmowe i nieograniczone; plan darmowy ma do 20 000 plików na wersję (ta aplikacja ma kilka) i 100 000 żądań na dobę dla kodu Workera, którego ta aplikacja nie używa (sam serwuje pliki). Nie ma karty ani płatnego planu w żadnym kroku. · source: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations

Inne miejsca, sprawdzone według tych samych kryteriów i niewybrane:

- **GitHub Pages**: na darmowym koncie tylko z publicznego repo; brak podglądu gałęzi i brak ochrony podglądu bez płatnego planu. · source: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- **Cloudflare Pages**: ma podglądy gałęzi i darmowe 500 buildów miesięcznie, ale to produkt, od którego Cloudflare kieruje nowe projekty do Workers; jego integracja z repo publikuje gałęzie sama, co nie spełnia wymagania wersji próbnej. · source: https://developers.cloudflare.com/pages/platform/limits

## Operational Story

- **Preview deploys**: w trakcie budowy podgląd gałęzi ogląda właściciel przez prywatną sieć Tailscale (usługa Factory, nie hosting). W Cloudflare nic się nie publikuje z gałęzi innej niż główna; workflow wdrożenia ma tylko wyzwalacz `push` na gałęź główną, a Workers Builds (integracja Cloudflare z repo) nie jest podłączone. Wersję wgraną `wrangler versions upload` otwiera każdy, kto zna jej adres, dopóki nie włączy się Cloudflare Access; jej nie używamy.
- **Secrets**: dwa sekrety w ustawieniach repo na GitHubie: `CLOUDFLARE_API_TOKEN` (token z uprawnieniem edycji Workers, tylko to konto i tylko ta aplikacja) i `CLOUDFLARE_ACCOUNT_ID`. Czyta je tylko krok wdrożenia w workflow. Rotacja: nowy token w panelu Cloudflare, zapis do repo, odwołanie starego; robi ją człowiek. Aplikacja sama nie ma żadnych sekretów ani kluczy.
- **Rollback**: `wrangler rollback` wraca do poprzedniej wersji (pliki statyczne wracają razem z wersją), czas nie zmierzony, dla małej strony statycznej powinien być krótki; polecenie pyta o powód i potwierdzenie, więc nie jest pewne, że da się je uruchomić bez człowieka (nie sprawdziłem flag bez pytań), dlatego w `## Wdrożenie` pole `cofnięcie` ma `brak`. Zwykła droga naprawy to cofnięcie zmiany w gałęzi głównej i ponowne wdrożenie przez workflow. Dane: aplikacja nie ma danych po stronie serwera, więc cofnięcie nie dotyka biegów w telefonach.
- **Approval**: człowiek: założenie konta Cloudflare, wystawienie i rotacja tokenu, ewentualne włączenie Access. Agent bez pytania: wdrożenie z gałęzi głównej przez workflow po przejściu testów.
- **Logs**: `npx wrangler deployments list` i `npx wrangler versions list` (tylko do odczytu) oraz dziennik przebiegu workflow `gh run view --log`. Aplikacja statyczna nie ma dziennika działania; dane o ruchu są w panelu Cloudflare.

## Wdrożenie

Pola wybranego hostingu (sekcja `## Wdrożenie` w `CLAUDE.md` powstanie przy pierwszym „Wdrażamy”, razem ze zgodą człowieka; adresy poznamy po założeniu konta Cloudflare):

- workflow: .github/workflows/wdrozenie.yml
- krok wdrożenia: Wdróż na Cloudflare
- narzędzia z sekretami: cloudflare/wrangler-action
- sekret: gh secret set CLOUDFLARE_API_TOKEN < token-cloudflare
- sekret: gh secret set CLOUDFLARE_ACCOUNT_ID < identyfikator-konta-cloudflare
- cofnięcie: brak
- adres: https://dziennik-biegow.<poddomena-konta>.workers.dev (poddomenę nadaje Cloudflare po założeniu konta)
- punkt zdrowia: https://dziennik-biegow.<poddomena-konta>.workers.dev/ (strona statyczna nie ma ustawień, więc nigdy nie odpowie 503 z nazwami brakujących ustawień; sprawdza tylko, że strona odpowiada 200)
- kopia: brak
- przywrócenie: brak
- przeniesienie: brak
- porównanie: brak

## Polecenia na serwerze

- brak

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Biegi są tylko w pamięci przeglądarki: zmiana telefonu, przeglądarki albo wyczyszczenie danych strony kasuje je, a serwer nie ma kopii | M | H | Znane ograniczenie z opisu („bez kont”): opisane w `co-zbuduje.md`. Kopii po stronie hostingu nie ma i nie powstanie bez kont; ewentualny eksport do pliku byłby osobną zmianą za zgodą właściciela. |
| Publiczny adres produkcji bez logowania: każdy, kto zna adres, otworzy pustą aplikację (jego własne biegi zapisałyby się tylko u niego) | M | L | Zamierzone („Bez kont i bez logowania”); na serwerze nie ma żadnych danych biegaczki. Nie wpisywać do kodu ani repo żadnych prawdziwych biegów. |
| Wersja podglądu wgrana `wrangler versions upload` jest publiczna, dopóki nie włączy się Cloudflare Access | L | L | Nie wgrywamy podglądów; workflow ma wyzwalacz tylko na gałęzi głównej. Gdy podglądy będą potrzebne, najpierw włączyć Access dla podglądów. |
| Integracja Cloudflare z repo (Workers Builds albo Pages) opublikowałaby inne gałęzie, wbrew wymaganiu wersji próbnej | L | M | Nie podłączać integracji z repo; publikuje tylko workflow na gałęzi głównej. |
| Wyciek tokenu Cloudflare z ustawień repo | L | M | Token ograniczony do edycji Workers jednego konta, trzymany tylko w sekretach repo, nigdy w kodzie; skan sekretów gitleaks w poleceniu sprawdzającym; rotacja przy podejrzeniu. |
| Brak pewności, czy `wrangler rollback` działa bez człowieka, więc cofnięcie wersji nie jest automatyczne | M | L | Pole `cofnięcie: brak`; naprawa przez cofnięcie zmiany w gałęzi głównej i ponowne wdrożenie; wersja strony statycznej jest mała i wdraża się krótko (czasu nie mierzyłem). |
| Zmiany w Cloudflare: Pages i Workers zbliżają się do jednego produktu, a część funkcji podglądów (Worker Previews) jest nowa i może być w becie | M | L | Używamy tylko podstaw (`wrangler deploy` ze statycznymi plikami); funkcje beta (Worker Previews) nie są potrzebne. Przy wdrożeniu przeczytać aktualny `wrangler.jsonc` i dokumentację nowszej wersji narzędzia. |
| Niesprawdzony w tej sesji limit użytkowników Access na darmowym planie | L | L | Access jest potrzebne tylko do ewentualnych podglądów; przed jego włączeniem sprawdzić cennik Zero Trust. |
| Zgodność wersji `wrangler` i `wrangler-action` z Node.js 24 z `mise.toml` | L | M | Przypiąć wersję `wrangler` w `package.json` projektu i sprawdzić ją w pierwszym kawałku, który dodaje workflow wdrożenia. |

## Getting Started

1. Założyć darmowe konto Cloudflare (bez karty) i, przy pierwszym „Wdrażamy”, wystawić token API z uprawnieniem edycji Workers oraz odczytać identyfikator konta; zapisać je jako sekrety repo `CLOUDFLARE_API_TOKEN` i `CLOUDFLARE_ACCOUNT_ID`. (Nie robimy tego teraz: nic nie zakładamy ani nie wdrażamy.)
2. Dodać `wrangler.jsonc` z nazwą `dziennik-biegow`, `compatibility_date` z dnia dodania pliku i `assets.directory` wskazującym folder ze stroną (bez `main`, bo to same pliki statyczne, bez kodu Workera); sprawdzić w dokumentacji zainstalowanej wersji `wrangler`, czy klucze (`assets`, `compatibility_date`) są nadal tymi, które opisano, bo konfiguracja Workers i Pages zmienia się między wersjami.
3. Przypiąć `wrangler` w `devDependencies` projektu i sprawdzić lokalnie bez konta: `npx wrangler deploy --dry-run` pokaże, które pliki zostaną wgrane, bez publikacji i bez logowania.
4. Dodać workflow `.github/workflows/wdrozenie.yml` z wyzwalaczem `on: push: branches: [main]`, który instaluje zależności, uruchamia polecenie sprawdzające i krokiem „Wdróż na Cloudflare” (`cloudflare/wrangler-action` z sekretami, polecenie `deploy`) publikuje stronę.
5. Po pierwszym wdrożeniu sprawdzić adres z `wrangler deployments list` i otworzyć go: strona ma odpowiadać 200, a dodanie biegu (5,2 km w 28:36) ma pokazać tempo 5:30 min/km.
