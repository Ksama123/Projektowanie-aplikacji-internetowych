# Zadanie 3. Koło zainteresowań

Czas: około 18 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Szkoła przyjmuje zgłoszenie do koła. Po kliknięciu „Wyślij” strona zostaje na miejscu. Skrypt pokazuje od razu wszystkie błędy, a nie tylko pierwszy. Gdy danych brakuje, potwierdzenia nie ma.

## Wymagania

1. Po kliknięciu „Wyślij” przeglądarka zostaje przy tej stronie, a wpisane dane nie znikają same.
2. Imię i nazwisko po odrzuceniu spacji z brzegów nie może być puste. Inaczej jedną z informacji jest linia „Podaj imię i nazwisko.”
3. Telefon po odrzuceniu spacji z brzegów musi składać się z dokładnie 9 cyfr i z niczego więcej. Inaczej jedną z informacji jest linia „Telefon musi mieć 9 cyfr.”
4. Zgoda musi być zaznaczona. Inaczej jedną z informacji jest linia „Zaznacz zgodę.”
5. Gdy jest więcej niż jeden błąd, w `#blad` widać wszystkie, każdy w osobnej linii, w kolejności: imię, telefon, zgoda. Akapit `#wynik` jest wtedy pusty.
6. Gdy błędów nie ma, `#blad` jest pusty, a `#wynik` ma tekst w postaci „Zgłoszenie przyjęte: Jan Kot, 500600700.” W potwierdzeniu nie ma spacji, które stały tylko na brzegu imienia albo telefonu.

## Przykład

Zostaw imię puste, wpisz telefon 12 i zostaw zgodę odznaczoną. Kliknij „Wyślij”. Strona się nie przeładowuje. W komunikacie są trzy linie: „Podaj imię i nazwisko.”, „Telefon musi mieć 9 cyfr.” i „Zaznacz zgodę.” Akapit wyniku jest pusty.

Wpisz imię „ Jan Kot ”, telefon „ 500600700 ” i zaznacz zgodę. Kliknij „Wyślij”. Komunikat błędu znika. W akapicie wyniku jest tekst „Zgłoszenie przyjęte: Jan Kot, 500600700.”
