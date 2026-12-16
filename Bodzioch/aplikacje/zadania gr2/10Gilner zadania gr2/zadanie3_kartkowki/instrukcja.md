# Zadanie 3. Kartkówki

Czas: około 15 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Nauczyciel liczy średnią z trzech kartkówek. Po kliknięciu „Oblicz” średnia jest zapisana zawsze z dwoma miejscami po przecinku. Gdy jest niższa niż 2, akapit wyniku dostaje klasę już opisaną w arkuszu stylów.

## Wymagania

1. Każda ocena jest liczbą od 1 do 6. Poza tym zakresem, przy pustym polu albo przy tekście, który nie jest liczbą, obliczenia nie ma.
2. Średnia to suma trzech ocen podzielona przez 3.
3. W akapicie `#wynik` tekst ma postać „Średnia: 3.00”. Zawsze widać dwa miejsca po przecinku i kropkę, nie przecinek.
4. Gdy średnia jest mniejsza niż 2, akapit `#wynik` ma klasę `slabo`. Gdy średnia jest równa 2 albo większa, tej klasy nie ma.
5. Przy niepoprawnych danych klasy `slabo` nie ma, a tekst brzmi „Uzupełnij trzy oceny.”

## Przykład

Wpisz oceny 3, 4 i 2, a potem kliknij „Oblicz”. Tekst brzmi „Średnia: 3.00” i nie jest czerwony.

Wpisz oceny 1, 1 i 2, a potem kliknij „Oblicz”. Tekst brzmi „Średnia: 1.33” i jest czerwony.

Wyczyść trzecią ocenę i kliknij „Oblicz”. Tekst brzmi „Uzupełnij trzy oceny.” Akapit nie jest czerwony.
