# Test Plan

> Risk-based test plan for this project. Read before writing a new test.
>
> Last updated: 2026-12-11

## 1. Strategy

Aplikacja to jeden ekran z dwiema regułami biznesowymi (tempo na kilometr i suma tygodnia od poniedziałku do niedzieli), więc większość testów to tanie testy jednostkowe `node --test` na czystej logice: dają najlepszy sygnał za najmniejszy koszt. Test w przeglądarce (Playwright, Chromium) trzyma tylko to, czego logika sama nie pokaże: zapis i odczyt z pamięci przeglądarki, komunikat błędu, układ w 1280×800 i 390×844 oraz zgodność ekranu z zaakceptowanym prototypem. Ryzyka biorą się z tego, że PRD mówi „aplikacja nie może pomylić sumy”, a prototyp ma na sztywno wpisane „dziś” i zmyślone dane w pamięci strony, więc tydzień, zegar i trwałość zapisu dopiero powstaną w kawałku S-01.

## 2. Risk Map

| # | Risk (failure scenario) | Impact | Likelihood | Source (evidence, not anchor) | Response |
|---|---|---|---|---|---|
| 1 | Suma tygodnia wychodzi zła: błąd zaokrąglenia liczb dziesiętnych albo bieg z niedzieli trafia do innego tygodnia niż bieg z poniedziałku | High | High | PRD Vision („aplikacja nie może pomylić sumy”), Success Criteria Primary, Business Logic; roadmap S-01 Risk; co-zbuduje.md `**Przykład.**` krok 2 | Trzy biegi z jednego tygodnia: 5,2 km, 8 km i 10,3 km dają 23,5 km, a liczba biegów to 3; bieg z niedzieli tego tygodnia wchodzi do sumy, bieg z poniedziałku następnego tygodnia i z niedzieli poprzedniego nie; test jednostkowy `node --test` z datą „dziś” podaną z zewnątrz, a ten sam przykład 23,5 km także w teście w przeglądarce; unikaj oczekiwanej wartości policzonej przez ten sam kod co implementacja i stałej daty „dziś” wpisanej w kod |
| 2 | „Dziś” jest liczone źle: aplikacja bierze datę ze sztywnej wartości jak prototyp albo z czasu UTC zamiast z dnia telefonu, więc w niedzielę wieczorem albo tuż po północy biegaczka widzi sumę zeszłego albo następnego tygodnia, a pole daty podpowiada zły dzień | High | Medium | PRD US-02 („w niedzielę otwiera aplikację”), FR-006 (data podpowiada dzisiejszy dzień), Business Logic („tydzień, do którego należy dzisiejszy dzień”); prototyp.html ma „dziś” na sztywno 2026-12-11; roadmap S-01 Risk (granica tygodnia) | Przy ustawionej strefie czasowej i zegarze przeglądarki (niedziela 23:30, poniedziałek 00:30) suma i podpowiedź daty dotyczą dnia z tej strefy; test w przeglądarce ze sterowanym zegarem i strefą, a logika dnia w teście jednostkowym z podaną datą; unikaj testu, który przechodzi tylko w strefie maszyny testowej albo w dniu, w którym go uruchomiono |
| 3 | Zapisane biegi znikają albo strona nie otwiera się: po ponownym otwarciu lista jest pusta, bo zapis nie trafił do pamięci przeglądarki, albo uszkodzony wpis w pamięci psuje całą stronę | High | Medium | PRD FR-005 (biegi są na liście po ponownym otwarciu), NFR (biegi tylko w przeglądarce), Non-Goals (brak kopii na serwerze); prototyp trzyma biegi tylko w zmiennej strony i gubi je po odświeżeniu | Po zapisaniu biegu i przeładowaniu strony bieg jest na liście z tym samym tempem, a suma tygodnia się nie zmienia; uszkodzona albo pusta zawartość pamięci daje pustą listę zamiast błędu na ekranie; test w przeglądarce z przeładowaniem (jeden przepływ) i test jednostkowy odczytu z uszkodzonych danych; unikaj sprawdzania tylko w tej samej sesji strony bez przeładowania, bo wtedy przechodzi także prototyp |
| 4 | Tempo na kilometr jest złe albo źle pokazane: błąd zaokrąglenia do pełnej sekundy, przecinek zamiast kropki w dystansie, tempo pokazane jako 5:60 | High | Low | PRD Success Criteria Primary, FR-002, Business Logic; co-zbuduje.md `**Przykład.**` krok 1 | Dystans 5,2 km i czas 28:36 dają na liście 5:30 min/km (to samo wejście i wynik co w opisie); do tego przypadki graniczne z PRD: zaokrąglenie do pełnej sekundy, sekundy poniżej 10 z zerem (np. 5:05), dystans z przecinkiem; test jednostkowy `node --test` plus ten sam przykład w przeglądarce; unikaj oczekiwanej wartości skopiowanej z wyniku funkcji, wartości biorą się z PRD i z ręcznego rachunku |
| 5 | Błędne albo brakujące pole zostaje zapisane jako bieg (0 km, czas 28:7, czas 99:99, pusta data) albo komunikat błędu nie pokazuje się | Medium | Medium | PRD FR-004 (komunikat „Wpisz datę, dystans (np. 5,2) i czas (np. 28:36).”, bieg się nie zapisuje), FR-006; abuse lens: untrusted input z trzech pól formularza | Dla każdego z trzech pól osobno (puste, zero, tekst, zły format czasu) pojawia się dokładnie ten komunikat, lista i suma się nie zmieniają, pamięć przeglądarki się nie zmienia; po poprawnym zapisie pola dystansu i czasu są puste, data podpowiada dziś, a komunikat znika; test jednostkowy parsera plus jeden przepływ w przeglądarce; unikaj sprawdzania samego faktu, że „jest jakiś błąd”, bez brzmienia komunikatu i bez sprawdzenia, że nic się nie zapisało |
| 6 | Ekran nie jest czytelny albo obsługiwalny na telefonie, albo odbiega od zaakceptowanego prototypu: przewijanie w poziomie, zasłonięty przycisk zapisu, wygląd inny niż ciemne tło i duże liczby | Medium | Medium | PRD Scenariusz pierwszej wersji (oba kroki w 1280×800 i 390×844), NFR (bez przewijania w poziomie), Secondary (ekran jak w prototypie); `prototyp/akceptacja.md` (sha256 `prototyp.html` 3faea972…); tech-stack.md `## Narzędzia testów` | W obu rozdzielczościach: brak przewijania w poziomie, pola daty, dystansu i czasu, przycisk zapisu, lista biegów i karta sumy tygodnia widoczne i klikalne; ekran aplikacji porównany z zaakceptowanym prototypem `context/foundation/prototyp/prototyp.html` (te same bloki: suma tygodnia, formularz, lista; te same teksty i układ), w tym samym Chromium, z tymi samymi danymi i tym samym zegarem; e2e Playwright, bo tylko przeglądarka pokaże układ; unikaj porównania pikseli na danych z żywego zegara albo losowych (test się sypie bez powodu) i sprawdzania „element istnieje” bez „jest klikalny” |
| 7 | Dane biegaczki wychodzą poza jej przeglądarkę albo wartość z pamięci psuje stronę: aplikacja wysyła bieg do usługi z zewnątrz, dołącza zewnętrzny skrypt albo wstawia zapisany tekst jako kod HTML | Medium | Low | PRD Guardrails („nie wychodzą poza jej telefon”), NFR, Access Control (single user, data on-device only); tech-stack.md `## Usługi zewnętrzne` (brak); abuse lens: secret or personal-data leakage i untrusted input; prototyp wstawia wartości przez `innerHTML` | Podczas zapisu i odczytu biegu nie ma żądań sieciowych poza plikami strony z tego samego adresu; bieg zapisany z tekstem w stylu `<img onerror=...>` w pamięci przeglądarki jest pokazany jako zwykły tekst albo odrzucony, bez wykonania kodu; test w przeglądarce z podsłuchem żądań i z wpisem podstawionym wprost do pamięci przeglądarki; unikaj sprawdzania samej obecności pliku bez usług (plik nie pokaże zachowania w czasie działania) |

Not tested on purpose: wygląd w przeglądarkach innych niż Chromium i dostępność hostingu (wdrożenie to osobne pierwsze „Wdrażamy”, nie ten plan).

## 3. Risks by Roadmap Item

| Roadmap item | Risks |
|---|---|
| S-01 `dziennik-biegow-wersja-1` — wpisać bieg (data, dystans, czas), zobaczyć go na liście z tempem na kilometr i zobaczyć sumę kilometrów tygodnia | #1, #2, #3, #4, #5, #6, #7 |

## 4. Stack

Test base: sparse — jest konfiguracja Playwright i polecenie `npm test`, ale tylko dwa pliki testów (serwer plików i jeden test strony), żaden nie dotyczy reguł biznesowych.

| Layer | Tool | Version | Notes |
|---|---|---|---|
| unit + integration | Node.js `node --test` (wbudowany) | 24.24.0 | Tempo, suma tygodnia, odczyt z pamięci i parser pól; bez dodatkowych pakietów; pliki `test/unit/**/*.test.mjs` |
| e2e | Playwright `@playwright/test`, Chromium | 1.65.0 | Pierwszy potrzebny w S-01. Dwa projekty: komputer 1280×800 i telefon 390×844; w obu sprawdzenie układu (bez przewijania w poziomie, elementy kroku widoczne i klikalne). Zegar i strefa czasu sterowane z testu, dane zasiewane wprost w pamięci przeglądarki |

## 5. Quality Gates

The gates are the `## Verify` command in `CLAUDE.md` (and the CI tests section, when present); this plan does not repeat them.
