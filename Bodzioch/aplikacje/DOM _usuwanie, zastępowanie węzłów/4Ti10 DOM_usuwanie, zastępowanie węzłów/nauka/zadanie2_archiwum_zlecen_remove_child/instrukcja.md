# Zadanie 2: Archiwizacja zleceń warsztatowych za pomocą parentElement.removeChild()

## Cel
Celem ćwiczenia jest opanowanie klasycznej metody usuwania węzłów `parentElement.removeChild()`. Ponieważ metoda ta zwraca referencję do usuniętego węzła, uczeń wykorzysta ten mechanizm do przenoszenia wykonanych zleceń naprawy z listy aktywnych napraw do spisu archiwalnego bez konieczności ponownego tworzenia elementów.

Wzorzec pobrania elementu z jednego kontenera przez `removeChild()` i natychmiastowego wpięcia go w inny kontener jest powszechnie stosowany w aplikacjach typu Kanban (np. Trello, Jira) do przesuwania kart zadań między kolumnami „W trakcie” i „Zrobione”, a także w systemach magazynowych przy kompletacji zamówień.

## Wskazówki aktywizujące
1. Przypomnij sobie z pliku `teoria.md` sekcję 3 (*Klasyczne usuwanie dziecka przez rodzica: parentElement.removeChild()*). Metoda ta przyjmuje jako argument węzeł potomny i zwraca ten węzeł do zmiennej.
2. Aby pobrać pierwszy element podrzędny z listy, możesz użyć właściwości `listaAktywnych.firstElementChild`.
3. Pamiętaj, aby przed próbą usunięcia sprawdzić, czy lista aktywnych zleceń posiada jeszcze jakiekolwiek elementy potomne.

## Treść do wpisania
W skrypcie należy zastosować następujące dosłowne etykiety i teksty:
- Komunikat o braku kolejnych zleceń: `"Wszystkie aktywne zlecenia serwisowe zostały pomyślnie przeniesione do archiwum"`
- Klasa CSS dla przeniesionego zlecenia: `"zlecenie-zrealizowane"`
- Identyfikator listy aktywnej: `"#lista-aktywnych"`
- Identyfikator listy archiwum: `"#lista-archiwum"`
- Identyfikator przycisku akcji: `"#btn-archiwizuj"`
- Identyfikator pola statusu: `"#status-warsztatu"`

## Wymagania
1. Pobierz referencje do elementów: listy aktywnych zleceń `#lista-aktywnych`, listy archiwalnej `#lista-archiwum`, przycisku `#btn-archiwizuj` oraz pola informacyjnego `#status-warsztatu`.
2. Zarejestruj zdarzenie `click` na przycisku `#btn-archiwizuj` za pomocą metody `addEventListener`.
3. W funkcji obsługi zdarzenia pobierz pierwszy element z listy aktywnej (`listaAktywnych.firstElementChild`).
4. Jeśli element istnieje:
   - Usuń go z listy aktywnej za pomocą metody `listaAktywnych.removeChild(zlecenie)`.
   - Dodaj do usuniętego elementu klasę CSS `"zlecenie-zrealizowane"` za pomocą `classList.add()`.
   - Dołącz usunięty element na końcu listy archiwalnej za pomocą `listaArchiwum.appendChild(zlecenie)`.
5. Sprawdź, czy na liście `#lista-aktywnych` pozostały jeszcze jakieś elementy. Jeśli lista jest pusta:
   - Ustaw treść pola `#status-warsztatu` na: `"Wszystkie aktywne zlecenia serwisowe zostały pomyślnie przeniesione do archiwum"`.
   - Zablokuj przycisk `#btn-archiwizuj`, ustawiając jego właściwość `disabled = true`.

## Przykład
- **Stan początkowy:** Na liście aktywnych zleceń znajdują się trzy pozycje (np. wymiana klocków hamulcowych, wymiana oleju, diagnostyka komputerowa). Lista archiwum jest pusta.
- **Akcja użytkownika:** Uczeń klika przycisk "Archiwizuj kolejne zlecenie".
- **Efekt:** Pierwsza pozycja znika z listy aktywnej i pojawia się w sekcji archiwum z zielonym oznaczeniem zrealizowania. Po trzykrotnym kliknięciu lista aktywna staje się pusta, przycisk zostaje zablokowany, a pod spodem wyświetla się informacja: `Wszystkie aktywne zlecenia serwisowe zostały pomyślnie przeniesione do archiwum`.
