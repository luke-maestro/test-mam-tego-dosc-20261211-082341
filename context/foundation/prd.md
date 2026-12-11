---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
context_type: greenfield
product_type: web-app
target_scale:
  users: small
  qps: "pomijalne (jedna biegaczka, ok. 4 wpisy tygodniowo)"
  data_volume: "ok. 200 biegów rocznie"
---

# Dziennik biegów

Źródło: zaakceptowany opis `context/foundation/co-zbuduje.md` (suma sha256 w `context/foundation/start.md`, sekcja „Akceptacja”). Ekrany i wygląd: zaakceptowany prototyp `context/foundation/prototyp/prototyp.html` (sha256 `3faea972b93b33a02c11966c8ff43f48e9cb14a67f16566937cd2d0f6f6ac8b5`, zapis w `context/foundation/prototyp/akceptacja.md`).

## Vision & Problem Statement

Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”. Notatka ma tylko dystans i czas, więc tempo trzeba liczyć ręcznie, a suma tygodnia wychodzi źle, bo biegi z notatek sumuje ręcznie.

Cel: biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy. Wystarczy wpisać trzy liczby: datę, dystans i czas. Arkusz w telefonie odpadł (jest za mały i formuła rozjeżdża się przy wpisywaniu), a aplikacja do biegania, którą próbowała, chce zegarka i konta.

## User & Persona

Jedna biegaczka, która biega cztery razy w tygodniu, na swoim telefonie. Sięga po aplikację zaraz po biegu, żeby wpisać datę, dystans i czas, a w niedzielę, żeby zobaczyć sumę kilometrów tygodnia. Biega sama; biegi są tylko jej i nikt inny ich nie ogląda.

## Success Criteria

### Primary

- Po wpisaniu daty, dystansu i czasu bieg pojawia się na liście z tempem na kilometr (5,2 km w 28:36 daje 5:30 min/km).
- Biegaczka widzi sumę kilometrów tego tygodnia, a suma jest zawsze poprawna (trzy biegi 5,2 km, 8 km i 10,3 km z jednego tygodnia dają 23,5 km).

### Secondary

- Wpisanie biegu zajmuje tylko trzy pola, bez zegarka, bez konta i bez logowania.
- Ekran wygląda jak w zaakceptowanym prototypie: ciemne tło i duże liczby.

### Guardrails

- Biegi są tylko biegaczki: nikt inny ich nie ogląda i nie wychodzą poza jej telefon.
- Bez kont i bez logowania.
- Aplikacja nic nie kosztuje i nie wymaga płatnych usług.

### Scenariusz pierwszej wersji

Aplikacja ma ekrany oglądane w przeglądarce, więc każdy krok Factory sprawdza sama przed scaleniem kawałka testem w przeglądarce w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. W obu sprawdza układ: bez przewijania w poziomie, elementy kroku widoczne i klikalne. Żaden krok nie wymaga danych niewidocznych w aplikacji ani usługi z zewnątrz, więc nie ma zdań „Na żywo” ani „Wyjątek”.

1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km. Czy bieg jest na liście z tempem 5:30 min/km? Tak albo nie.
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km; w obu rozdzielczościach nie ma przewijania w poziomie, a pola daty, dystansu i czasu, przycisk zapisu i lista biegów są widoczne i klikalne.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia. Czy suma tygodnia wynosi 23,5 km? Tak albo nie.
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km; w obu rozdzielczościach nie ma przewijania w poziomie, a karta sumy tygodnia jest widoczna.

## User Stories

### US-01: Biegaczka zapisuje bieg i widzi tempo

- **Given** biegaczka po biegu z telefonem w ręku
- **When** wpisuje datę, dystans 5,2 km i czas 28:36 i zapisuje bieg
- **Then** widzi bieg na liście z tempem 5:30 min/km

### US-02: Biegaczka widzi sumę tygodnia

- **Given** biegaczka z zapisanymi biegami z tego tygodnia (od poniedziałku do niedzieli)
- **When** w niedzielę otwiera aplikację
- **Then** widzi sumę kilometrów tego tygodnia

## Functional Requirements

Ekrany i stany z zaakceptowanego prototypu: jeden ekran z trzema blokami (suma tygodnia, formularz nowego biegu, lista biegów).

- FR-001: Biegaczka może wpisać bieg: datę, dystans w kilometrach i czas w minutach i sekundach (mm:ss). Priority: must-have
- FR-002: Biegaczka widzi każdy bieg na liście (od najnowszego) z tempem na kilometr, datą, dystansem i czasem; tempo jest największą liczbą wiersza. Priority: must-have
- FR-003: Biegaczka widzi na górze ekranu sumę kilometrów bieżącego tygodnia (poniedziałek–niedziela) jako dużą liczbę oraz liczbę biegów w tym tygodniu. Priority: must-have
- FR-004: Gdy data, dystans albo czas brakuje lub jest błędny, biegaczka widzi komunikat „Wpisz datę, dystans (np. 5,2) i czas (np. 28:36).”, a bieg się nie zapisuje. Priority: must-have
- FR-005: Biegi zostają zapisane w przeglądarce jej telefonu i są na liście po ponownym otwarciu aplikacji. Priority: must-have
- FR-006: Po zapisaniu biegu pola dystansu i czasu się czyszczą, a data podpowiada dzisiejszy dzień. Priority: must-have

## Non-Functional Requirements

- Biegi nie opuszczają telefonu biegaczki: żadne dane biegów nie wychodzą poza jej przeglądarkę.
- Ekran jest czytelny i obsługiwalny na telefonie (390×844) i na komputerze (1280×800), bez przewijania w poziomie.
- Wygląd: ciemne tło i duże liczby.
- Aplikacja nie kosztuje nic w użyciu i nie wymaga konta ani zegarka.

## Business Logic

Tempo biegu to czas podzielony przez dystans (min/km), a suma tygodnia to suma dystansów biegów od poniedziałku do niedzieli.

Biegaczka podaje datę, dystans i czas biegu. Aplikacja pokazuje tempo na kilometr (zaokrąglone do pełnej sekundy, np. 28:36 na 5,2 km to 5:30 min/km) i sumę kilometrów tygodnia, do którego należy dzisiejszy dzień. Tydzień liczy się od poniedziałku do niedzieli, bo w niedzielę biegaczka sumuje tydzień. Biegaczka widzi to na jednym ekranie zaraz po zapisaniu biegu.

## Access Control

Single user; no auth; data lives on-device only. Biegi są tylko biegaczki, nikt inny ich nie ogląda.

## Non-Goals

- Konta i logowanie: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.
- Przenoszenie starych biegów z notatek: biegi z notatek zostają w notatkach, a biegaczka wpisuje tylko nowe biegi (opis nie mówi o starych wpisach).
- Kopia biegów na serwerze: bez kont nie ma kopii, więc biegaczka, która zmieni przeglądarkę albo telefon albo wyczyści dane strony, straci zapisane biegi.

## Open Questions

None.
