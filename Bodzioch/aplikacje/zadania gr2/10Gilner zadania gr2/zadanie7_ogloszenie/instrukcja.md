# Zadanie 7. Ogłoszenie

To zadanie jest dla osób, które skończyły zadania 1–6. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Redaktor widzi, ile znaków jeszcze może wpisać w ogłoszeniu. Limit wynosi 140 znaków. Liczba pozostałych miejsc zmienia się przy każdej zmianie treści, bez osobnego przycisku. Gdy nie zostało nic, akapit dostaje klasę już opisaną w arkuszu stylów.

## Wymagania

1. Puste pole oznacza 140 pozostałych znaków. Tekst akapitu `#zostalo` ma postać „Zostało znaków: 140”.
2. Liczą się wszystkie znaki aktualnej treści, także spacje.
3. Pole nie przyjmuje więcej niż 140 znaków. Przy pełnym polu akapit brzmi „Zostało znaków: 0” i ma klasę `limit`.
4. Gdy zostaje choć jeden znak, klasy `limit` nie ma.
5. Zmiana jest widoczna od razu po dopisaniu albo skasowaniu znaku. Na stronie nie ma przycisku do przeliczania.

## Przykład

Na starcie akapit brzmi „Zostało znaków: 140” i nie jest czerwony.

Wpisz `abc`. Tekst zmienia się na „Zostało znaków: 137” i nadal nie jest czerwony.

Gdy treść ma 140 znaków, akapit jest czerwony i brzmi „Zostało znaków: 0”. Usuń jeden znak. Czerwony kolor znika, a tekst brzmi „Zostało znaków: 1”.
