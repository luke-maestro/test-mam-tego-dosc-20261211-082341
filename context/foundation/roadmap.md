---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
updated: 2026-12-11
prd_version: 1
---

# Roadmap: Dziennik biegów

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index.

Opis „Co zbuduję” nie ma części „Pierwsza wersja i następne kawałki”, więc roadmapa ma jedną pozycję: pierwszą wersję z opisu. Szkielet (strona z prototypu w `public/`, serwer plików, testy Node i Playwright, polecenie sprawdzające) już jest, więc fundamentów nie ma. Hostingu i wdrożenia tu nie ma: hosting wybrano w `context/foundation/infrastructure.md`, a konto i wdrożenie robi pierwsze „Wdrażamy”, nad działającą aplikacją.

## At a glance

| ID   | Change ID               | Outcome (user can …)                                                                                   | Prerequisites | PRD refs                                                      | Status |
| ---- | ----------------------- | ------------------------------------------------------------------------------------------------------ | ------------- | ------------------------------------------------------------- | ------ |
| S-01 | dziennik-biegow-wersja-1 | wpisać bieg (data, dystans, czas), zobaczyć go na liście z tempem na kilometr i zobaczyć sumę kilometrów tygodnia | —             | US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006 | ready  |

## Foundations

Brak: szkielet z kroku startu dostarcza stronę, serwer plików, testy i polecenie sprawdzające, a PRD nie wymaga kont, usług ani infrastruktury, które trzeba postawić przed pierwszym kawałkiem.

## Slices

### S-01: Pierwsza wersja Dziennika biegów

- **Outcome:** user can wpisać datę, dystans (km) i czas (mm:ss) biegu, zobaczyć bieg na liście od najnowszego z tempem na kilometr (5,2 km w 28:36 daje 5:30 min/km) oraz zobaczyć na górze sumę kilometrów bieżącego tygodnia, poniedziałek–niedziela, z liczbą biegów (5,2 + 8 + 10,3 km daje 23,5 km); biegi zostają w przeglądarce telefonu po ponownym otwarciu, a błędne albo brakujące pole daje komunikat „Wpisz datę, dystans (np. 5,2) i czas (np. 28:36).” bez zapisu. Ekran według `context/foundation/prototyp/prototyp.html` (prototyp ma jeden ekran z trzema blokami i bez wariantów stanu, więc nie ma parametru `?state=`).
- **Change ID:** dziennik-biegow-wersja-1
- **Potrzebuje:** nic
- **PRD refs:** US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005, FR-006
- **Prerequisites:** —
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:** —
- **Risk:** Jedyny kawałek pierwszej wersji, więc kończy go koniec PRD. Ryzyko: błąd zaokrąglenia sumy kilometrów (np. 5,2 + 8 + 10,3) albo pomylenie granicy tygodnia (poniedziałek–niedziela); w zakresie są testy Node dla tempa i sumy oraz testy Playwright w Chromium w 1280×800 i 390×844 dla obu kroków scenariusza z PRD (bez przewijania w poziomie, pola, przycisk zapisu, lista i karta sumy widoczne i klikalne). Biegi tylko w przeglądarce telefonu (znane ograniczenie „bez kont”): żadne dane biegów nie wychodzą poza przeglądarkę.
- **Status:** ready

## Done

(Empty on first generation; `/archive` appends entries.)
