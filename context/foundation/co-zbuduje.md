# Co zbuduję: Dziennik biegów

**Problem.** Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Nie zna tempa biegu | Notatka ma tylko dystans i czas, a tempo trzeba liczyć ręcznie | „aplikacja pokazuje tempo na kilometr” | krok 1 |
| Suma tygodnia wychodzi źle | Biegi z notatek sumuje ręcznie na kalkulatorze | „co niedzielę sumuję tydzień na kalkulatorze, często się mylę” | krok 2 |

**Przykład.**
1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km.

**Po co w strategii.** Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy.

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.

**Czego nie wiem.**
- nic

**Istniejące dane.** Biegi z notatek zostają w notatkach; aplikacja ich nie przenosi, a biegaczka wpisuje tylko nowe biegi (dodałem, bo opis nie mówi o starych wpisach).

**Czy warto to budować.** Biegaczka biega cztery razy w tygodniu i co tydzień liczy ręcznie, więc „często się myli”. Arkusz w telefonie odpadł, a Strava chce zegarka i konta. Trzy pola i dwie liczby to mała robota.
- Wykonalność: niskie — jedna strona, bez serwera danych, bez kont i bez płatnych usług.

**Granice.** Biegi są tylko biegaczki, nikt inny ich nie ogląda; instaluję Node.js i Playwright do testów, nic nie kosztuje, a poza serwer wychodzi tylko kod do repo.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo wpisuje na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo to nie aplikacja ze sklepu; strona — działa; terminal — nie działa, bo to nie terminal; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja; laboratorium — nie działa, bo to aplikacja człowieka.

**Ograniczenia.**
- Biegi zapisują się w przeglądarce jednego telefonu: biegaczka, która zmieni przeglądarkę albo telefon, albo wyczyści dane strony, straci zapisane biegi, bo aplikacja nie ma kont ani kopii na serwerze (dodałem, bo „bez kont” wyklucza kopię na serwerze).
- Tydzień liczy się od poniedziałku do niedzieli, bo w niedzielę biegaczka sumuje tydzień (dodałem, bo opis nie podaje, od którego dnia liczyć).

**W czym zbuduję i co zainstaluję.** Jedna strona w zwykłym HTML, CSS i JavaScript, bez frameworka i biblioteki wyglądu, z ciemnym tłem i dużymi liczbami jak w Stravie; biegi w pamięci przeglądarki. Testy: Node (`node --test`) dla tempa i sumy oraz Playwright dla ekranu w dwóch rozdzielczościach, telefonu i komputera; zainstaluję: Node.js i Playwright z przeglądarką do testów (bez administratora).

**Potrzebne zgody.**
- publiczne repo https://github.com/luke-maestro/test-mam-tego-dosc-20261211-082341 i wysyłka kodu na końcu startu
- domyślne zabezpieczenia projektu
