# Dziennik biegów

Prosta aplikacja do zapisywania biegów: po biegu wpisujesz datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i sumę kilometrów tygodnia (od poniedziałku do niedzieli). Bez kont i bez logowania; biegi zostają w przeglądarce telefonu.

To jedna zwykła strona (HTML, CSS i JavaScript, bez budowania) w `public/index.html`. Jej początkiem jest zaakceptowany prototyp (`context/foundation/prototyp/prototyp.html`).

## Uruchomienie lokalne

```
npm start
```

Wymaga Node.js 24 (`mise install` instaluje go bez roota). Strona otwiera się pod adresem wypisanym przez polecenie (domyślnie http://127.0.0.1:4173/). Port bierze ze zmiennej środowiska `PORT`, adres ze zmiennej `HOST` (domyślnie tylko 127.0.0.1). Gdy port jest zajęty, polecenie wypisuje, kto go trzyma, jak go zwolnić i jak uruchomić stronę na wolnym porcie.

## Sprawdzenie i testy

```
npm run verify    # lint, testy logiki (node --test) i skan sekretów w historii gita (gitleaks)
npm run test:ci   # testy strony w przeglądarce (Playwright, Chromium, 1280×800 i 390×844)
```
