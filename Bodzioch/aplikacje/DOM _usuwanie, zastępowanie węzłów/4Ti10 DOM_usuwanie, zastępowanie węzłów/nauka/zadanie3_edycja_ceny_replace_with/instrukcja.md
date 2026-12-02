# Zadanie 3: Dynamiczna edycja stawki lokalu za pomocą element.replaceWith()

## Cel
Celem ćwiczenia jest opanowanie nowoczesnej metody zastępowania węzłów `element.replaceWith()`. Uczeń implementuje popularny wzorzec interfejsu użytkownika "edycja w miejscu" (in-place editing), w którym statyczny element tekstowy jest bezpośrednio zastępowany aktywnym polem formularza, a po zatwierdzeniu zmian — nowym, sformatowanym węzłem wynikowym.

Wzorzec `replaceWith()` jest szeroko stosowany w nowoczesnych aplikacjach webowych, takich jak panele CRM, arkusze kalkulacyjne online (np. Google Sheets, Notion) czy edytory profili użytkowników, w których kliknięcie tekstu natychmiast zamienia go w pole edycji bez konieczności przeładowywania widoku.

## Wskazówki aktywizujące
1. Przypomnij sobie z pliku `teoria.md` sekcję 4 (*Zastępowanie węzłów: parentElement.replaceChild() oraz element.replaceWith()*). Metodę `replaceWith()` wywołujemy bezpośrednio na elemencie podmienianym.
2. Gdy tworzysz pole `<input>` do edycji, pamiętaj o ustawieniu atrybutu `type = "number"` oraz przypisaniu mu wartości liczbowej odczytanej z dotychczasowej ceny.
3. Po podmianie elementu w DOM stara referencja przestaje wskazywać na aktualny element na stronie. **Nie zapisuj `#cena-lokalu` w stałej na górze pliku** — przy każdym kliknięciu „Edytuj stawkę” pobierz bieżący element ponownie przez `document.getElementById('cena-lokalu')`. Przy zatwierdzaniu odwołuj się do zmiennej `poleEdycji`.

## Treść do wpisania
W skrypcie należy zastosować następujące dosłowne etykiety i teksty:
- Komunikat potwierdzający aktualizację: `"Stawka ofertowa lokalu została pomyślnie zaktualizowana w cenniku"`
- Przyrostek jednostki walutowej: `" PLN netto"`
- Domyślna wartość stawki: `4500`
- Klasa stylu pola edycyjnego: `"pole-ceny"`
- Klasa stylu zatwierdzonej ceny: `"wartosc-ceny"`
- Identyfikator elementu ceny: `"#cena-lokalu"`
- Identyfikator przycisku edycji: `"#btn-edytuj-cene"`
- Identyfikator przycisku zatwierdzenia: `"#btn-zatwierdz-cene"`
- Identyfikator pola komunikatu: `"#komunikat-ceny"`

## Wymagania
1. Pobierz referencje do elementów: `#btn-edytuj-cene`, `#btn-zatwierdz-cene` oraz `#komunikat-ceny`. Elementu `#cena-lokalu` **nie pobieraj na stałe na początku skryptu** — odczytuj go dopiero wewnątrz handlera edycji.
2. Zadeklaruj zmienną w zasięgu nadrzędnym do przechowywania referencji do aktywnego pola edycyjnego (`let poleEdycji = null;`).
3. Zarejestruj zdarzenie `click` na przycisku `#btn-edytuj-cene`:
   - Pobierz bieżący element `#cena-lokalu` przez `document.getElementById('cena-lokalu')` i odczytaj z niego wartość liczbową (użyj `parseInt(..., 10)`). Jeśli wartość jest niepoprawna (`NaN` lub ≤ 0), przyjmij domyślnie `4500`.
   - Utwórz element `<input>` za pomocą `document.createElement('input')`.
   - Ustaw atrybut `type` na `"number"`, klasę na `"pole-ceny"` oraz właściwość `value` na odczytaną kwotę.
   - Zastąp element ceny nowo utworzonym polem za pomocą metody `cenaElement.replaceWith(poleEdycji)`.
   - Ukryj przycisk `#btn-edytuj-cene` (ustaw `style.display = 'none'`) i pokaż przycisk `#btn-zatwierdz-cene` (ustaw `style.display = 'inline-block'`).
   - Wyczyść treść pola `#komunikat-ceny` (ustaw pusty ciąg znaków).
4. Zarejestruj zdarzenie `click` na przycisku `#btn-zatwierdz-cene`:
   - Pobierz wartość z `poleEdycji.value` i przekonwertuj na liczbę za pomocą `parseInt(..., 10)`. Jeśli wartość jest pusta, wynosi `NaN` albo jest ≤ 0, przyjmij wartość `4500`.
   - Utwórz nowy element `<span>` o identyfikatorze `id = "cena-lokalu"` oraz klasie `"wartosc-ceny"`.
   - Ustaw treść tekstową nowego spana na wartość liczbową z dopiskiem `" PLN netto"`.
   - Zastąp pole edycyjne nowym elementem spana za pomocą `poleEdycji.replaceWith(nowySpan)`, a następnie ustaw `poleEdycji = null`.
   - Ukryj przycisk `#btn-zatwierdz-cene` i przywróć widoczność `#btn-edytuj-cene`.
   - W polu `#komunikat-ceny` wyświetl tekst: `"Stawka ofertowa lokalu została pomyślnie zaktualizowana w cenniku"`.

## Przykład
- **Stan początkowy:** W ofercie lokalu widoczna jest cena `4500 PLN netto` oraz przycisk "Edytuj stawkę". Przycisk zatwierdzenia jest ukryty.
- **Akcja użytkownika:** Uczeń klika "Edytuj stawkę", wpisuje w polu liczbę `5200` i klika "Zatwierdź nową cenę".
- **Efekt:** Pole edycji zostaje zastąpione elementem `<span>` z napisem `5200 PLN netto`, przyciski wracają do pierwotnego stanu, a pod spodem pojawia się zielony komunikat: `Stawka ofertowa lokalu została pomyślnie zaktualizowana w cenniku`.
