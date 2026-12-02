# Sprawdzian B – Zadanie 2: Wiek (`blur`)

## Cel

Szablon ma pole `#ageInput` i komunikat `#msgBox` z tekstem „Oczekiwanie na dane...”. Twoja praca jest w `skrypt.js`. Gdy pole traci fokus (zdarzenie `blur`), sprawdzasz wpis. Puste pole albo wartość, która nie jest liczbą, daje klasę `error` i tekst „Błędne dane”. Wiek mniejszy niż 18 daje klasę `warning` i tekst „Wymagana zgoda rodzica”. Wiek 18 albo więcej daje klasę `success` i tekst „Wiek zweryfikowany”. Przed dodaniem nowej klasy zdejmij z komunikatu pozostałe dwie.

W stopce zostawiasz „Imię Nazwisko klasa”.

## Przydatne

Sprawdzanie ma się wydarzyć dopiero przy wyjściu z pola, nie przy każdym znaku. Wpis musisz zamienić na liczbę i odróżnić „to nie liczba” od zwykłej wartości. Trzy stany koloru nie mogą zostać naraz — zostaw tylko jeden.

## Wymagania

1. Sprawdzanie dzieje się przy wyjściu z pola, a nie przy pisaniu.
2. Są trzy stany i ich kolory się nie mieszają.
3. W stopce zostawiasz „Imię Nazwisko klasa”.

## Przykład

Wpisz `16` i kliknij obok pola. Komunikat dostaje klasę `warning` i pokazuje „Wymagana zgoda rodzica”. Wpisz `21` i wyjdź z pola: widać „Wiek zweryfikowany” w stanie `success`. Wyczyść pole i wyjdź z niego: pojawia się „Błędne dane” w stanie `error`.
