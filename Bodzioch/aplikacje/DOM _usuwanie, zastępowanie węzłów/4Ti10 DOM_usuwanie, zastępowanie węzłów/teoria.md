# Teoria: DOM — usuwanie i zastępowanie węzłów

> ✦ **Materiały wspomagane AI** — treść działu powstała z udziałem narzędzi AI
> według programu i standardów INF.03; przed zajęciami weryfikuje ją nauczyciel.

---

## 1. Cykl życia elementów w drzewie DOM

Interfejs strony rzadko jest statyczny: elementy powstają, zmieniają treść, a gdy nie są już potrzebne — trzeba je usunąć lub zastąpić.

Poprzedni moduł dotyczył tworzenia i wstawiania węzłów (`createElement()`, `appendChild()`, `append()`, `prepend()`, `insertBefore()`). Tu zamykamy cykl życia: usuwanie (`remove()`, `removeChild()`), podmiana (`replaceWith()`, `replaceChild()`) oraz czyszczenie kontenera (`replaceChildren()`).

Usunięcie węzła z DOM powoduje przeliczenie układu strony (reflow) i ponowne odrysowanie fragmentu (repaint). Dlatego operacje na drzewie warto robić świadomie — zwłaszcza przy listach i koszykach.

---

## 2. Bezpośrednie usuwanie węzła: metoda `element.remove()`

Najprostszą metodą usunięcia elementu z DOM jest wywołanie bezargumentowej metody `remove()` bezpośrednio na tym węźle.

```javascript
// Wyszukujemy element, który użytkownik chce odrzucić
const powiadomienie = document.querySelector('.komunikat-ostrzezenie');

// Usuwamy element bezpośrednio z drzewa dokumentu
if (powiadomienie) {
  powiadomienie.remove();
}
```

Metoda `element.remove()` jest dostępna we wszystkich współczesnych przeglądarkach. Nie wymaga ona wcześniejszego pobierania referencji do rodzica ani sprawdzania, czy rodzic rzeczywiście istnieje w hierarchii dokumentu. Jeśli element nie posiada rodzica (np. został już wcześniej usunięty lub nie był jeszcze wpięty do DOM), wywołanie `remove()` zakończy się sukcesem bez wyrzucenia błędu.

> **Po co to jest:** Metoda `element.remove()` pozwala na szybkie i czytelne usunięcie elementu, gdy posiadamy do niego bezpośrednią referencję (np. podczas obsługi zdarzenia kliknięcia w przycisk zamykający baner informacyjny).
>
> **Typowa pomyłka:** Próba przekazania argumentu do metody, np. `document.body.remove(element)`. Pamiętaj, że `remove()` wywołujemy bezpośrednio na elemencie, który chcemy skasować, bez żadnych parametrów.

---

## 3. Klasyczne usuwanie dziecka przez rodzica: `parentElement.removeChild()`

Przed wprowadzeniem metody `remove()` standardem w języku JavaScript była metoda `removeChild()`. Wywołuje się ją na elemencie nadrzędnym (rodzicu), przekazując referencję do węzła podrzędnego, który ma zostać usunięty.

```javascript
const lista = document.getElementById('lista-zamowien');
const pierwszaPozycja = lista.querySelector('li');

if (pierwszaPozycja) {
  // Usuwamy pierwsze dziecko z listy i odbieramy referencję do usuniętego węzła
  const usunietyElement = lista.removeChild(pierwszaPozycja);
  
  console.log('Usunięto pozycję:', usunietyElement.textContent);
}
```

Główną cechą wyróżniającą `removeChild()` na tle `remove()` jest fakt, że metoda ta **zwraca referencję do usuniętego węzła**. Usunięty element znika ze struktury strony, ale nadal istnieje w pamięci podręcznej skryptu jako pełnoprawny obiekt DOM. Możemy go z łatwością zmodyfikować i wpiąć w inne miejsce strony (np. zrealizować mechanizm „Cofnij usunięcie” lub przenieść zamówienie z sekcji „Oczekujące” do sekcji „Archiwum”).

Gdy chcemy usunąć element za pomocą `removeChild()`, ale nie mamy pod ręką zmiennej z rodzicem, możemy skorzystać z właściwości `parentElement`:

```javascript
const elementDoUsuniecia = document.querySelector('.pozycja-koszyka');
if (elementDoUsuniecia && elementDoUsuniecia.parentElement) {
  elementDoUsuniecia.parentElement.removeChild(elementDoUsuniecia);
}
```

> **Po co to jest:** Metoda `removeChild()` jest niezastąpiona, gdy planujemy ponownie wykorzystać usunięty węzeł (np. mechanizm kosza z opcją przywracania danych lub przenoszenie kafelków pomiędzy kolumnami tablicy zadań).
>
> **Typowa pomyłka:** Wywołanie `parentElement.removeChild(childNode)`, gdzie `childNode` nie jest bezpośrednim dzieckiem wskazanego rodzica (lecz np. wnukiem lub elementem z innej części dokumentu). Spowoduje to natychmiastowe wyrzucenie błędu wykonania `DOMException: NotFoundError`.

---

## 4. Zastępowanie węzłów: `parentElement.replaceChild()` oraz `element.replaceWith()`

Częstym zadaniem programisty aplikacji internetowej jest podmiana jednego elementu na inny — na przykład zamiana statycznej etykiety tekstowej `<span>` na pole edycji `<input>` po kliknięciu przycisku „Edytuj”, albo zamiana ikony ładowania na właściwy komunikat.

W języku JavaScript mamy do dyspozycji dwie metody realizujące to zadanie:

### Metoda klasyczna: `parentElement.replaceChild(nowyWezel, staryWezel)`

Metoda ta przyjmuje dwa parametry: pierwszy to nowy węzeł, który ma pojawić się na stronie, a drugi to stary węzeł, który ma zostać zastąpiony.

```javascript
const lista = document.getElementById('lista-statusow');
const staryStatus = document.getElementById('status-oczekiwanie');

// Tworzymy nowy węzeł zastępujący
const nowyStatus = document.createElement('li');
nowyStatus.className = 'status-sukces';
nowyStatus.textContent = 'Zlecenie zrealizowane pomyślnie';

// Wykonujemy podmianę
lista.replaceChild(nowyStatus, staryStatus);
```

### Metoda nowoczesna: `element.replaceWith(...noweWezlyLubTeksty)`

Metoda `replaceWith()` jest odpowiednikiem `remove()`, lecz zamiast po prostu skasować węzeł, wstawia w jego dokładne miejsce w hierarchii jeden lub więcej nowych węzłów albo ciągów tekstowych.

```javascript
const komunikatLadowania = document.getElementById('loader');

const nowyKomunikat = document.createElement('div');
nowyKomunikat.className = 'komunikat-sukces';
nowyKomunikat.textContent = 'Dane zostały pomyślnie załadowane z serwera.';

// Podmieniamy węzeł bezpośrednio
komunikatLadowania.replaceWith(nowyKomunikat);
```

> **Po co to jest:** Zastępowanie węzłów pozwala na płynną modyfikację struktury interfejsu w tym samym punkcie drzewa DOM, bez konieczności mozolnego ustalania indeksu elementu czy usuwania i wstawiania w dwóch odrębnych krokach.
>
> **Typowa pomyłka:** Mylenie kolejności argumentów w `replaceChild(nowyWezel, staryWezel)`. Pamiętaj regułę: **nowy wchodzi na miejsce starego** — nowy jest pierwszym argumentem, stary drugim.

---

## 5. Masowe czyszczenie zawartości kontenera: `replaceChildren()` vs inne metody

W aplikacjach często zachodzi potrzeba całkowitego wyczyszczenia listy wyników, tabeli produktów czy panelu komunikatów przed wyrenderowaniem nowej partii danych.

W historii JavaScriptu stosowano trzy główne podejścia do tego problemu:

### Podejście 1: Nowoczesne `element.replaceChildren()` (zalecane)

Wywołanie metody `replaceChildren()` bez żadnych argumentów usuwa wszystkie węzły potomne danego elementu w jednej, zoptymalizowanej operacji przeglądarki:

```javascript
const kontenerWynikow = document.getElementById('kontener-wynikow');

// Całkowite wyczyszczenie wszystkich dzieci kontenera
kontenerWynikow.replaceChildren();
```

Możemy również przekazać do `replaceChildren(...noweElementy)` listę nowych węzłów, co spowoduje wyczyszczenie starych dzieci i natychmiastowe wstawienie nowych w ramach pojedynczego przeliczenia układu strony.

### Podejście 2: Klasyczna pętla `while` z `removeChild()`

Przed standaryzacją `replaceChildren()` czyszczenie realizowano w pętli:

```javascript
const lista = document.getElementById('lista-zamowien');

while (lista.firstChild) {
  lista.removeChild(lista.firstChild);
}
```

Pętla sprawdza, czy w elemencie znajduje się przynajmniej jedno dziecko (`lista.firstChild`). Dopóki tak jest, usuwa pierwsze dziecko. Choć w pełni poprawna, metoda ta generuje wielokrotne powtórzenia operacji w silniku przeglądarki.

### Podejście 3: Wyczyszczenie przez `element.innerHTML = ""`

Przypisanie pustego ciągu znaków do właściwości `innerHTML` usuwa wszystkie węzły i tekst:

```javascript
const tabela = document.getElementById('cialo-tabeli');
tabela.innerHTML = '';
```

Choć bardzo popularne i proste, w przypadku dużych struktur DOM lub elementów z podpiętymi zdarzeniami metoda `replaceChildren()` jest uznawana za czystszą semantycznie i bezpieczniejszą architektonicznie.

> **Po co to jest:** Masowe czyszczenie kontenera pozwala na natychmiastowy reset widoku (np. przed wyświetleniem wyników nowego wyszukiwania lub po kliknięciu przycisku „Wyczyść koszyk”).
>
> **Typowa pomyłka:** Zapomnienie o wyczyszczeniu kontenera przed renderowaniem nowej partii danych, co powoduje dublowanie się wyników przy każdym kolejnym kliknięciu przycisku filtrującego.

---

## 6. Usuwanie elementów w reakcji na zdarzenia: delegacja zdarzeń

W dynamicznych interfejsach przycisk „Usuń” znajduje się niemal przy każdym wierszu tabeli lub pozycji listy. Rejestrowanie osobnego nasłuchiwacza zdarzeń (`addEventListener`) dla każdego przycisku z osobna przy tworzeniu elementu jest dopuszczalne, ale mało wydajne i podatne na wycieki pamięci.

Standardem branżowym jest **wzorzec delegacji zdarzeń** (event delegation), w którym rejestrujemy jeden wspólny nasłuchiwacz na elemencie nadrzędnym (np. na liście `<ul>` lub tabeli `<table>`).

```javascript
const listaZadan = document.getElementById('lista-zadan');

listaZadan.addEventListener('click', (event) => {
  // Sprawdzamy, czy kliknięty element lub jego przodek to przycisk usuwania
  const przyciskUsun = event.target.closest('.btn-usun');
  
  if (przyciskUsun) {
    // Wyszukujemy element li, który zawiera ten przycisk
    const wierszDoUsuniecia = przyciskUsun.closest('li');
    
    if (wierszDoUsuniecia) {
      // Usuwamy cały wiersz z drzewa DOM
      wierszDoUsuniecia.remove();
      
      // Wywołujemy ewentualną funkcję przeliczającą sumy/liczniki
      aktualizujLicznikZadan();
    }
  }
});
```

Dzięki metodzie `event.target.closest('.selektor')` przeglądarka przeszukuje drzewo DOM w górę od klikniętego punktu i znajduje właściwy element docelowy, nawet jeśli wewnątrz przycisku znajduje się dodatkowy znacznik (np. `<span>` z tekstem lub ikona `<img>`).

> **Po co to jest:** Delegacja zdarzeń pozwala obsłużyć kliknięcia przycisków usuwania w elementach, które zostały dodane do strony dynamicznie w trakcie działania aplikacji, bez potrzeby ponownego wiązania zdarzeń.
>
> **Typowa pomyłka:** Użycie `event.target.classList.contains('btn-usun')` zamiast `event.target.closest('.btn-usun')`. Jeśli wewnątrz przycisku znajduje się element potomny (np. ikona lub pogrubiony tekst), `event.target` wskaże na ten wewnętrzny element, przez co warunek nie zostanie spełniony.

---

## 7. Usunięcie z drzewa DOM a ukrycie wizualne w CSS

Jednym z fundamentalnych pytań architektonicznych w programowaniu frontendu jest wybór pomiędzy fizycznym usunięciem węzła z drzewa DOM a jego ukryciem wizualnym za pomocą stylów CSS:

| Cecha | `element.remove()` / `removeChild()` | `classList.add('ukryty')` / `display: 'none'` |
|---|---|---|
| **Obecność w DOM** | Węzeł jest całkowicie wyjęty z drzewa dokumentu | Węzeł nadal istnieje w drzewie DOM |
| **Wyszukiwanie przez selektory** | `document.querySelector()` zwróci `null` | Element jest nadal odnajdywany w DOM |
| **Pamięć przeglądarki** | Węzeł może zostać zwolniony przez Garbage Collector | Węzeł zajmuje stałą pamięć w drzewie DOM |
| **Dostępność (a11y)** | Czytniki ekranu całkowicie ignorują usunięty węzeł | Niewidoczny dla czytników przy `display: none` |
| **Kiedy stosować?** | Trwałe skasowanie pozycji z koszyka, bazy, listy | Przełączanie zakładek, filtrów, tymczasowe chowanie |

> **Po co to jest:** Świadomy wybór między usunięciem a ukryciem zapobiega zaśmiecaniu drzewa DOM tysiącami niepotrzebnych węzłów przy zachowaniu płynności działania aplikacji.
>
> **Typowa pomyłka:** Stosowanie `element.remove()` w sytuacjach, gdy element będzie musiał pojawić się ponownie za chwilę (np. menu rozwijane lub okno dialogowe modalne). W takich przypadkach znacznie lepsze jest manipulowanie klasą CSS `.ukryty`.
