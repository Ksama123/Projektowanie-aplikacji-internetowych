# Zadanie 2. Raty

Czas: około 20 minut. Pracujesz w pliku `script.js`. Strona i wygląd są gotowe. Nazwy narzędzi masz w pliku `Wykaz_metod.md` w katalogu nadrzędnym.

## Cel

Skarbnik dzieli kwotę na równe raty z dokładnością do grosza. Ostatnia rata wyrównuje resztę, tak aby suma wszystkich rat wróciła do kwoty wyjściowej. Po kliknięciu „Podziel” widać ratę zwykłą i ostatnią albo prośbę o poprawne dane.

## Wymagania

1. Kwota jest liczbą złotych większą od zera. Liczba rat jest całkowita i mieści się od 2 do 12.
2. Gdy kwota albo liczba rat nie spełnia punktu 1, w `#wynik` jest wyłącznie tekst „Uzupełnij kwotę i liczbę rat.”
3. Zwykła rata to kwota podzielona przez liczbę rat, zaokrąglona do grosza, czyli do dwóch miejsc po przecinku.
4. Ostatnia rata to to, co zostaje z kwoty po odjęciu zwykłej raty pomnożonej przez liczbę rat zmniejszoną o jeden. Też jest zapisana do grosza.
5. Tekst ma postać „Rata: 33.33 zł. Ostatnia rata: 33.34 zł.” Zawsze widać dwa miejsca po przecinku i kropkę.

## Przykład

Wpisz kwotę 100 i 3 raty, a potem kliknij „Podziel”. Tekst brzmi „Rata: 33.33 zł. Ostatnia rata: 33.34 zł.”

Wpisz kwotę 50 i 2 raty, a potem kliknij „Podziel”. Tekst brzmi „Rata: 25.00 zł. Ostatnia rata: 25.00 zł.”

Wpisz kwotę 80 i 1 ratę, a potem kliknij „Podziel”. Tekst brzmi „Uzupełnij kwotę i liczbę rat.”
