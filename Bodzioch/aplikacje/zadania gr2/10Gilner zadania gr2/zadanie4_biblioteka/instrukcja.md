# Zadanie 4. Biblioteka

Czas: około 15 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Biblioteka zapisuje adres e-mail czytelnika. Po kliknięciu „Zapisz” strona zostaje na miejscu. Uczeń widzi albo jeden komunikat błędu, albo potwierdzenie z przyjętym adresem.

## Wymagania

1. Po kliknięciu „Zapisz” przeglądarka zostaje przy tej stronie, a wpisane dane nie znikają same.
2. Spacje na początku i na końcu każdego pola nie liczą się jako część adresu. Pole wypełnione samymi spacjami jest puste.
3. Skrypt nie sprawdza, czy w adresie jest znak @. Sprawdza tylko, czy po odrzuceniu spacji z brzegów oba pola zawierają ten sam, niepusty tekst. Wielkość liter ma znaczenie.
4. Gdy pierwszy adres jest pusty, w `#blad` jest tekst „Podaj adres e-mail.” Akapit `#wynik` jest wtedy pusty. Także wtedy, gdy drugie pole jest inne albo również puste.
5. Gdy pierwszy adres jest niepusty, a drugi po odrzuceniu spacji nie jest z nim identyczny, w `#blad` jest tekst „Adresy e-mail różnią się.” Akapit `#wynik` jest pusty.
6. Gdy oba pola są poprawne, `#blad` jest pusty, a `#wynik` ma tekst w postaci „Zapisano adres: Anna@szkola.pl.” W potwierdzeniu nie ma spacji, które stały tylko na brzegu.

## Przykład

Zostaw oba pola puste i kliknij „Zapisz”. Pod formularzem jest tekst „Podaj adres e-mail.”, a akapit wyniku jest pusty. Strona się nie przeładowuje.

Wpisz w pierwszym polu „Anna@szkola.pl”, a w drugim „anna@szkola.pl”, i kliknij „Zapisz”. Komunikat zmienia się na „Adresy e-mail różnią się.” Akapit wyniku nadal jest pusty.

Wpisz w pierwszym polu „ Anna@szkola.pl ”, a w drugim „Anna@szkola.pl”, i kliknij „Zapisz”. Komunikat błędu znika. W akapicie wyniku jest tekst „Zapisano adres: Anna@szkola.pl.”
