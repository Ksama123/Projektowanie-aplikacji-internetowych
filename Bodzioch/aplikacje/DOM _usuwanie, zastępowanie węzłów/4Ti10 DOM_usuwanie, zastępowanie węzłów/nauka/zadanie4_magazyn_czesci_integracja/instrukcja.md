# Zadanie 4: Zarządzanie spisem magazynowym — integracja usuwania, podmiany i czyszczenia

## Cel
Celem zadania integrującego jest połączenie wszystkich poznanych technik manipulacji cyklem życia węzłów w jednej spójnej aplikacji magazynowej. Uczeń implementuje delegację zdarzeń na dynamicznej liście towarów, obsługuje usuwanie wiersza za pomocą `element.remove()`, podmianę statusu dostępności za pomocą `element.replaceWith()` oraz masowe czyszczenie całego spisu za pomocą zoptymalizowanej metody `replaceChildren()`.

Kompleksowe zarządzanie węzłami poprzez delegację zdarzeń stanowi standard produkcyjny w panelach e-commerce (np. Allegro, Amazon), systemach zarządzania magazynem (WMS) oraz aplikacjach do obsługi zamówień i koszyków zakupowych, gdzie pozycje są wielokrotnie usuwane, modyfikowane i resetowane.

## Wskazówki aktywizujące
1. Przypomnij sobie z pliku `teoria.md` sekcję 6 (*Usuwanie elementów w reakcji na zdarzenia: delegacja zdarzeń*). Jeden nasłuchiwacz na liście `#lista-czesci` obsłuży kliknięcia wszystkich przycisków wewnątrz elementów listy.
2. Użyj `event.target.closest('.btn-usun')` oraz `event.target.closest('.btn-status')`, aby precyzyjnie sprawdzić rodzaj klikniętej akcji.
3. Po każdej operacji usunięcia pojedynczej pozycji lub wyczyszczenia listy wywołaj funkcję pomocniczą przeliczającą liczbę pozostałych elementów w drzewie DOM.

## Treść do wpisania
W skrypcie należy zastosować następujące dosłowne etykiety i teksty:
- Prefiks licznika pozycji: `"Liczba zarejestrowanych podzespołów w magazynie: "`
- Komunikat o pustym magazynie: `"Magazyn jest pusty — brak zarejestrowanych podzespołów"`
- Treść statusu dostępności: `"Dostępny w magazynie"`
- Treść statusu oczekiwania: `"Oczekuje na dostawę"`
- Klasa stylu pozycji listy: `"pozycja-czesci"`
- Klasa przycisku usuwania: `"btn-usun"`
- Klasa przycisku zmiany statusu: `"btn-status"`
- Klasa stylu odznaki: `"status-odznaka"`
- Klasa statusu dostępnego: `"status-dostepny"`
- Klasa statusu oczekującego: `"status-zamowiony"`
- Identyfikator kontenera listy: `"#lista-czesci"`
- Identyfikator przycisku czyszczenia: `"#btn-wyczysc-liste"`
- Identyfikator pola licznika: `"#licznik-czesci"`

## Wymagania
1. Pobierz referencje do elementów: `#lista-czesci`, `#btn-wyczysc-liste` oraz `#licznik-czesci`.
2. Zdefiniuj funkcję pomocniczą `aktualizujLicznik()`, która zlicza elementy `li` w liście `#lista-czesci`:
   - Jeśli liczba elementów jest większa od zera, wyświetla w `#licznik-czesci` tekst `"Liczba zarejestrowanych podzespołów w magazynie: "` z doklejoną liczbą pozycji.
   - Jeśli liczba elementów wynosi zero, wyświetla w `#licznik-czesci` komunikat: `"Magazyn jest pusty — brak zarejestrowanych podzespołów"`.
3. Wywołaj funkcję `aktualizujLicznik()` na początku działania skryptu, aby wyświetlić stan początkowy.
4. Zarejestruj zdarzenie `click` na kontenerze `#lista-czesci` w oparciu o wzorzec delegacji zdarzeń:
   - Sprawdź, czy kliknięto przycisk usuwania: `const btnUsun = event.target.closest('.btn-usun');`. Jeśli tak, znajdź nadrzędny element `li` za pomocą `btnUsun.closest('li')`, usuń go ze strony metodą `remove()` i zaktualizuj licznik.
   - Sprawdź, czy kliknięto przycisk zmiany statusu: `const btnStatus = event.target.closest('.btn-status');`. Jeśli tak, znajdź wewnątrz danego elementu `li` znacznik odznaki `.status-odznaka`. Jeśli odznaka posiada klasę `status-dostepny`, utwórz nowy element `<span>` z klasami `"status-odznaka status-zamowiony"` i tekstem `"Oczekuje na dostawę"`, po czym zamień stary span nowym za pomocą `replaceWith()`. W przeciwnym razie utwórz span z klasami `"status-odznaka status-dostepny"` i tekstem `"Dostępny w magazynie"` i podmień go.
5. Zarejestruj zdarzenie `click` na przycisku `#btn-wyczysc-liste`:
   - Wyczyść wszystkie elementy potomne z listy `#lista-czesci` za pomocą metody `replaceChildren()`.
   - Zaktualizuj stan licznika za pomocą funkcji `aktualizujLicznik()`.

## Przykład
- **Stan początkowy:** W spisie magazynowym widoczne są 4 podzespoły z zielonymi odznakami "Dostępny w magazynie". Licznik wskazuje `Liczba zarejestrowanych podzespołów w magazynie: 4`.
- **Akcja użytkownika:** Uczeń klika "Przełącz status" przy karcie graficznej (odznaka zmienia się na żółtą "Oczekuje na dostawę"), następnie klika "Usuń" przy pamięci RAM (pozycja znika, licznik wskazuje 3), a na końcu klika "Wyczyść cały spis".
- **Efekt:** Wszystkie elementy listy zostają błyskawicznie usunięte z drzewa DOM za pomocą `replaceChildren()`, a licznik wyświetla informację: `Magazyn jest pusty — brak zarejestrowanych podzespołów`.
