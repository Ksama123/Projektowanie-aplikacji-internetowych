# Pomoc krótka ogólna: DOM — usuwanie i zastępowanie węzłów

Poręczny przewodnik składniowy i organizacyjny dla uczniów realizujących zadania z manipulacji cyklem życia węzłów w strukturze DOM.

---

## 1. Organizacja pracy i pliki zadania

Każde zadanie w module zawiera dwa foldery: folder roboczy (szablon startowy dla ucznia) oraz folder referencyjny z kompletnym, działającym kodem.

| Element | Folder zadania (szablon ucznia) | Folder `rozwiazanie/` (wzorzec referencyjny) |
|---|---|---|
| **`index.html`** | Kompletna struktura strony z identyfikatorami i kontenerami; nie zmieniaj struktury bez wyraźnego polecenia | Pełna, wzorcowa struktura dokumentu |
| **`style.css`** | Gotowe reguły wizualne, style alertów, kart, tabel i klas stanowych | Identyczny arkusz stylów |
| **`script.js`** | Przygotowane pobieranie elementów i komentarze instruktażowe; tu wpisujesz swoje rozwiązanie | Pełna, wzorcowa implementacja logiki JavaScript |

---

## 2. Zestawienie metod usuwania i zastępowania węzłów

| Metoda | Na czym wywołujemy? | Argumenty | Co robi? | Co zwraca? |
|---|---|---|---|---|
| `element.remove()` | Na usuwanym węźle | Brak | Usuwa bezpośrednio węzeł z drzewa DOM | `undefined` |
| `parent.removeChild(child)` | Na elemencie nadrzędnym (rodzicu) | Węzeł potomny do usunięcia | Usuwa dziecko z rodzica; element zostaje w pamięci skryptu | Usunięty węzeł |
| `parent.replaceChild(new, old)` | Na elemencie nadrzędnym (rodzicu) | `nowyWezel`, `staryWezel` | Zastępuje stary węzeł nowym wewnątrz rodzica | Stary (zastąpiony) węzeł |
| `element.replaceWith(...nodes)` | Na podmienianym węźle | Jeden lub więcej nowych węzłów/tekstów | Wstawia nowe elementy dokładnie w miejsce dotychczasowego | `undefined` |
| `element.replaceChildren(...nodes)` | Na kontenerze nadrzędnym | Opcjonalna lista nowych węzłów | Czyści całą zawartość elementu i wstawia nowe węzły (lub pozostaje pusty) | `undefined` |

---

## 3. Przykłady wzorcowe (ściąga do zadań)

### Bezpośrednie usunięcie elementu po kliknięciu
```javascript
const powiadomienie = document.querySelector('.komunikat-alert');
if (powiadomienie) {
  powiadomienie.remove();
}
```

### Delegacja zdarzeń przy usuwaniu wiersza tabeli lub listy
```javascript
const kontenerListy = document.getElementById('lista-zamowien');

kontenerListy.addEventListener('click', (event) => {
  const przyciskUsun = event.target.closest('.btn-usun');
  if (przyciskUsun) {
    const pozycja = przyciskUsun.closest('li');
    if (pozycja) {
      pozycja.remove();
      // Opcjonalnie: wywołaj funkcję aktualizującą licznik lub sumę
    }
  }
});
```

### Zastąpienie karty statusu nowym elementem
```javascript
const staryStatus = document.getElementById('karta-statusu');
const nowyStatus = document.createElement('div');
nowyStatus.className = 'status-potwierdzony';
nowyStatus.textContent = 'Operacja zakończona powodzeniem';

staryStatus.replaceWith(nowyStatus);
```

### Szybkie wyczyszczenie kontenera wyników
```javascript
const wyniki = document.getElementById('kontener-wynikow');
wyniki.replaceChildren(); // Usuwa wszystkie dzieci jednym wywołaniem
```

---

## 4. Szybkie przypomnienie i dobre praktyki

1. **Konsola DevTools (klawisz F12):** Zawsze trzymaj otwartą konsolę w karcie *Console*. Jeśli wywołasz `removeChild()` na elemencie, który nie jest dzieckiem rodzica, natychmiast zobaczysz błąd `NotFoundError`.
2. **Karta Elements w DevTools:** Obserwuj na żywo drzewo DOM w przeglądarce podczas klikania przycisków. Zobaczysz, jak węzły `<li>` lub `<div>` znikają z kodu HTML lub są natychmiast podmieniane.
3. **Pamiętaj o `event.target.closest()`:** Gdy klikniesz w przycisk, w którym znajduje się ikona lub tekst, `event.target` wskaże ten element wewnętrzny. Metoda `closest('.klasa')` niezawodnie odnajdzie właściwy kontener przycisku.
4. **Nowoczesne `replaceChildren()` zamiast pętli:** Jeśli zadanie wymaga usunięcia wszystkich pozycji z listy, nie musisz pisać pętli `while` ani `innerHTML = ""` — wystarczy wywołać `lista.replaceChildren()`.
5. **Sprawdzaj istnienie elementu:** Zanim wywołasz `element.remove()`, upewnij się za pomocą instrukcji `if (element)`, że selektor faktycznie odnalazł węzeł na stronie.
6. **Po `replaceWith()` odśwież referencję:** Jeśli podmieniasz element o danym `id`, nie trzymaj go w stałej z początku skryptu — przy kolejnej edycji pobierz go ponownie (`getElementById` / `querySelector`).
7. **Koszty w listach:** Odczytuj `data-koszt` przez `element.dataset.koszt` i formatuj sumę przez `toFixed(2)`.
