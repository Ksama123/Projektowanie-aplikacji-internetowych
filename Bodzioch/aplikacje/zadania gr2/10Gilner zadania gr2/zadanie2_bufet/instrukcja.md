# Zadanie 2. Bufet

Czas: około 18 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Bufet szkolny podlicza dodatki do zestawu. Po kliknięciu „Oblicz” widać sumę zaznaczonych pozycji i nazwę najdroższej z nich. Gdy nic nie jest zaznaczone, zostaje jeden komunikat, a kwoty nie ma.

## Wymagania

1. Herbata kosztuje 4 zł, sok 5 zł, ciasto 7 zł, a kanapka 9 zł.
2. Do sumy wchodzi tylko zaznaczony dodatek. Niezaznaczony nie zmienia kwoty.
3. Najdroższy dodatek to zaznaczona pozycja o największej cenie. W tekście podajesz jej nazwę, tak jak brzmi przy polu: Herbata, Sok, Ciasto albo Kanapka.
4. Gdy jest choć jeden zaznaczony dodatek, akapit `#blad` jest pusty, a `#wynik` ma tekst w postaci „Suma: 16 zł. Najdroższy dodatek: Kanapka.”
5. Gdy nic nie jest zaznaczone, `#blad` ma tekst „Wybierz co najmniej jeden dodatek.”, a `#wynik` jest pusty.

## Przykład

Zaznacz kanapkę i ciasto, a potem kliknij „Oblicz”. Komunikat błędu jest pusty. W akapicie wyniku jest tekst „Suma: 16 zł. Najdroższy dodatek: Kanapka.”

Zostaw samą herbatę i kliknij „Oblicz” ponownie. Tekst zmienia się na „Suma: 4 zł. Najdroższy dodatek: Herbata.”

Odznacz wszystkie dodatki i kliknij „Oblicz”. Pojawia się tekst „Wybierz co najmniej jeden dodatek.”, a akapit wyniku jest pusty.
