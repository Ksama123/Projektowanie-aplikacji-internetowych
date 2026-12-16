# Zadanie 1. Kostiumy

Czas: około 18 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Wypożyczalnia kostiumów liczy kwotę za cały okres. Uczeń wybiera model, podaje liczbę dni i może doliczyć kaucję. Po kliknięciu „Oblicz” w akapicie wyniku widać kwotę albo prośbę o uzupełnienie danych.

## Wymagania

1. Kostium baśniowy kosztuje 20 zł za dzień, historyczny 40 zł za dzień, a zwierzęcy 50 zł za dzień.
2. Kwota za dni jest iloczynem ceny jednego dnia i liczby dni.
3. Gdy liczba dni jest równa 4 albo większa, od kwoty za dni odejmij 10 procent. Przy 3 dniach i mniej rabatu nie ma.
4. Zaznaczona kaucja dodaje 20 zł do kwoty już po rabacie. Kaucja nie wchodzi do obniżki. Niezaznaczona kaucja nie zmienia kwoty.
5. W akapicie `#wynik` pojawia się tekst w postaci „Do zapłaty: 144 zł”. Kwota jest liczbą pełnych złotych, bez miejsc po przecinku.
6. Gdy model nie jest wybrany albo liczba dni nie jest całkowita i większa od zera, w `#wynik` jest wyłącznie tekst „Uzupełnij dane.”

## Przykład

Wybierz kostium historyczny, wpisz 4 dni, zostaw kaucję odznaczoną i kliknij „Oblicz”. W akapicie wyniku jest tekst „Do zapłaty: 144 zł”.

Wpisz 3 dni przy tym samym kostiumie i kliknij „Oblicz” ponownie. Tekst zmienia się na „Do zapłaty: 120 zł”.

Wybierz kostium baśniowy, wpisz 4 dni, zaznacz kaucję i kliknij „Oblicz”. Tekst zmienia się na „Do zapłaty: 92 zł”.
