# Zadanie 6. Składki

Czas: około 20 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Skarbnik dopisuje składki klasowe. Każde poprawne kliknięcie „Dopisz” dodaje kolejną pozycję do listy i przelicza sumę wszystkich dopisanych kwot. Po przekroczeniu 200 zł suma dostaje klasę już opisaną w arkuszu stylów.

## Wymagania

1. Imię po odrzuceniu spacji z brzegów nie może być puste. Kwota musi być liczbą większą albo równą zero. Zero jest poprawną kwotą.
2. Gdy imię jest puste albo kwota jest pusta, ujemna albo nie jest liczbą, nowa pozycja się nie pojawia. Zostaje tekst „Podaj imię i kwotę nieujemną.” Wcześniejsze pozycje i dotychczasowa suma zostają bez zmian.
3. Poprawna składka dopisuje na końcu listy element o tekście „Ola — 40 zł”. Poprzednie elementy zostają.
4. Akapit `#suma` pokazuje sumę wszystkich dopisanych kwot, w postaci „Suma: 40 zł”. Kwota nie dostaje dopisanych zer po przecinku.
5. Gdy suma jest większa niż 200 zł, akapit `#suma` ma klasę `ponad`. Gdy suma jest równa 200 zł albo mniejsza, tej klasy nie ma. Przy poprawnym dopisaniu akapit `#blad` jest pusty.

## Przykład

Wpisz imię Ola i kwotę 40, a potem kliknij „Dopisz”. Na liście jest jedna pozycja „Ola — 40 zł”. Pod listą jest tekst „Suma: 40 zł” i nie jest czerwony.

Wpisz imię Maks i kwotę 180, a potem kliknij „Dopisz”. Na liście są obie pozycje, w tej kolejności. Suma brzmi „Suma: 220 zł” i jest czerwona.

Wyczyść imię, zostaw kwotę 10 i kliknij „Dopisz”. Lista nadal ma dwie pozycje, a suma nadal wynosi 220 zł. Nad listą jest tekst „Podaj imię i kwotę nieujemną.”
