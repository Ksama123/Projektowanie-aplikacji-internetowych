# Zadanie 5. Giełda podręczników

Czas: około 18 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Giełda pokazuje podręczniki, które mieszczą się w podanej cenie. Po kliknięciu „Pokaż” droższe wiersze znikają, a akapit podaje, ile pozycji zostało. Zła cena przywraca całą tabelę.

## Wymagania

1. Cena każdego podręcznika jest zapisana przy jego wierszu w atrybucie `data-cena`. Ta sama liczba widać w kolumnie „Cena”. Nagłówek tabeli nie jest podręcznikiem.
2. Podręcznik zostaje widoczny, gdy jego cena jest mniejsza albo równa podanemu maksimum. Znika tylko droższy wiersz.
3. Niewidoczny wiersz ma klasę `ukryty`. Ta klasa jest już opisana w arkuszu stylów. Widoczny wiersz tej klasy nie ma.
4. Po poprawnej cenie akapit `#wynik` ma tekst w postaci „Pasujące podręczniki: 2.” Liczba dotyczy widocznych podręczników.
5. Gdy pole ceny jest puste albo wartość nie jest liczbą większą albo równą zero, klasa `ukryty` znika ze wszystkich wierszy podręczników, a `#wynik` ma tekst „Podaj cenę maksymalną.”

## Przykład

Wpisz 30 i kliknij „Pokaż”. W tabeli zostają język polski i historia. Akapit brzmi „Pasujące podręczniki: 2.” Matematyka, język angielski i biologia nie są widoczne.

Wpisz 28 i kliknij „Pokaż” ponownie. Zostają język polski i historia, bo polski kosztuje dokładnie 28 zł. Akapit nadal brzmi „Pasujące podręczniki: 2.”

Wyczyść pole ceny i kliknij „Pokaż”. Wróciło wszystkie pięć podręczników, a akapit brzmi „Podaj cenę maksymalną.”
