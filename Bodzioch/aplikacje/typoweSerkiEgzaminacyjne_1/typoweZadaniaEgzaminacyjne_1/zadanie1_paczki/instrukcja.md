# Zadanie 1. Dwie paczki

Czas: około 18 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Nadawca porównuje koszt dwóch paczek. Po kliknięciu „Porównaj” skrypt liczy każdą paczkę osobno i pokazuje, która jest tańsza oraz o ile. Gdy którejś paczki nie da się policzyć, porównania nie ma.

## Wymagania

1. Mała paczka kosztuje 12 zł za sztukę, średnia 18 zł, a duża 27 zł. Kwota paczki to cena jednej sztuki pomnożona przez liczbę sztuk.
2. Zaznaczone ubezpieczenie dodaje 8 zł do tej paczki, jeden raz. Niezaznaczone ubezpieczenie nie zmienia kwoty tej paczki.
3. Gdy w którejkolwiek paczce nie wybrano rozmiaru albo liczba sztuk nie jest całkowita i większa od zera, w `#wynik` jest wyłącznie tekst „Uzupełnij obie paczki.”
4. Gdy obie kwoty są równe, tekst brzmi „Obie paczki kosztują tyle samo: 26 zł.” Na końcu jest wspólna kwota.
5. Gdy paczka A jest tańsza, tekst brzmi „Tańsza jest paczka A. Różnica: 4 zł.” Gdy tańsza jest paczka B, w tekście jest paczka B. Różnica jest liczbą dodatnią, bez miejsc po przecinku.

## Przykład

Dla paczki A wybierz małą, wpisz 2 sztuki i zostaw ubezpieczenie odznaczone. Dla paczki B wybierz małą, wpisz 1 sztukę i zaznacz ubezpieczenie. Kliknij „Porównaj”. W akapicie jest tekst „Tańsza jest paczka B. Różnica: 4 zł”.

Ustaw obie paczki jako średnie, po 1 sztuce, obie z ubezpieczeniem, i kliknij „Porównaj”. Tekst zmienia się na „Obie paczki kosztują tyle samo: 26 zł.”

Wyczyść rozmiar paczki A i kliknij „Porównaj”. Tekst zmienia się na „Uzupełnij obie paczki.”
