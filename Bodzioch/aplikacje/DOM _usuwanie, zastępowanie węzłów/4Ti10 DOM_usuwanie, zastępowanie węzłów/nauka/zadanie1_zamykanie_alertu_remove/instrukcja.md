# Zadanie 1: Zamykanie powiadomienia systemowego za pomocą element.remove()

## Cel
Celem ćwiczenia jest opanowanie bezpośredniego usuwania elementu z drzewa DOM za pomocą metody `element.remove()`. Uczeń rejestruje zdarzenie kliknięcia na przycisku zamykania powiadomienia, wyszukuje element alertu w strukturze strony i usuwa go z dokumentu, a następnie aktualizuje status systemowy.

Umiejętność natychmiastowego usuwania węzłów ze strony to podstawa nowoczesnych interfejsów webowych. Dokładnie ten mechanizm stosowany jest w serwisach internetowych przy zamykaniu banerów informacyjnych o plikach cookies, odrzucaniu powiadomień push oraz usuwaniu komunikatów ostrzegawczych w panelach administracyjnych.

## Wskazówki aktywizujące
1. Przypomnij sobie z pliku `teoria.md` sekcję 2 (*Bezpośrednie usuwanie węzła: metoda element.remove()*). Metoda ta nie wymaga znajomości rodzica elementu.
2. Zanim wywołasz metodę `remove()`, upewnij się za pomocą instrukcji warunkowej `if`, czy element faktycznie został odnaleziony w dokumencie.
3. Otwórz panel deweloperski przeglądarki (klawisz F12) na zakładce *Elements* i obserwuj, jak znacznik `<div>` powiadomienia znika z drzewa dokumentu po kliknięciu przycisku.

## Treść do wpisania
W skrypcie należy zastosować następujące dosłowne etykiety i teksty:
- Komunikat potwierdzający zamknięcie: `"Powiadomienie techniczne zostało pomyślnie usunięte z widoku"`
- Identyfikator kontenera alertu: `"#komunikat-alert"`
- Identyfikator przycisku zamykania: `"#btn-zamknij-alert"`
- Identyfikator pola statusu: `"#status-systemu"`

## Wymagania
1. Pobierz referencje do elementów: przycisku `#btn-zamknij-alert`, alertu `#komunikat-alert` oraz pola informacyjnego `#status-systemu`.
2. Zarejestruj zdarzenie `click` na przycisku `#btn-zamknij-alert` z użyciem metody `addEventListener`.
3. W funkcji obsługi zdarzenia sprawdź, czy element `#komunikat-alert` istnieje w dokumencie.
4. Jeśli element istnieje, usuń go bezpośrednio z drzewa DOM za pomocą metody `remove()`.
5. W polu `#status-systemu` ustaw treść tekstową za pomocą właściwości `textContent` na wartość: `"Powiadomienie techniczne zostało pomyślnie usunięte z widoku"`.
6. Zablokuj przycisk `#btn-zamknij-alert`, ustawiając jego właściwość `disabled` na `true`.

## Przykład
- **Stan początkowy:** Na stronie wyświetla się żółty baner ostrzegawczy z treścią o planowanych pracach konserwacyjnych oraz przycisk "Zamknij powiadomienie". Pole statusu jest puste.
- **Akcja użytkownika:** Uczeń klika przycisk "Zamknij powiadomienie".
- **Efekt:** Baner ostrzegawczy natychmiast znika z drzewa DOM, przycisk staje się nieaktywny, a w polu statusu pojawia się tekst `Powiadomienie techniczne zostało pomyślnie usunięte z widoku`.
