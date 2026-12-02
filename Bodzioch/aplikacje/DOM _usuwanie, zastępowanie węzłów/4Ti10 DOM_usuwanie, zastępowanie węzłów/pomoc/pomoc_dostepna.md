# Pomoc dostępna: DOM — usuwanie i zastępowanie węzłów

Wersja materiału dydaktycznego przygotowana z myślą o uczniach preferujących jednoznaczny, dosłowny przekaz instruktażowy.

---

## 1. Słowniczek pojęć tego działu

- **Węzeł DOM (Node):** Pojedynczy element w strukturze strony internetowej, na przykład znacznik `<div>`, `<li>` lub `<p>`.
- **Rodzic (parentElement):** Element nadrzędny, który bezpośrednio zawiera inny element w kodzie HTML. Na przykład lista `<ul>` jest rodzicem dla elementów `<li>`.
- **`element.remove()`:** Instrukcja języka JavaScript, która całkowicie kasuje wybrany element ze strony internetowej.
- **`parentElement.removeChild(dziecko)`:** Instrukcja, która usuwa wskazane dziecko z wnętrza rodzica i zwraca ten usunięty element do zmiennej.
- **`parentElement.replaceChild(nowy, stary)`:** Instrukcja, która wyjmuje stary element z rodzica i wstawia w jego miejsce nowy element.
- **`element.replaceWith(nowy)`:** Instrukcja wywoływana na elemencie, która bezpośrednio zastępuje go nowym elementem.
- **`element.replaceChildren()`:** Instrukcja, która usuwa wszystkie elementy potomne znajdujące się wewnątrz wskazanego kontenera.
- **Delegacja zdarzeń:** Technika polegająca na nasłuchiwaniu kliknięcia na dużym kontenerze i sprawdzaniu za pomocą `event.target.closest()`, który przycisk został wciśnięty.
- **`data-koszt` / `dataset.koszt`:** Atrybut danych w HTML (`data-koszt="120"`) odczytywany w JavaScript jako `element.dataset.koszt`.

---

## 2. Stała kolejność wykonywania każdego zadania

Wykonuj poniższe kroki dokładnie w podanej kolejności dla każdego ćwiczenia:

1. Otwórz plik `instrukcja.md` znajdujący się w folderze danego zadania. Przeczytaj dokładnie sekcję z wymaganiami oraz sekcję z dosłownymi tekstami do wpisania.
2. Otwórz plik `index.html` w przeglądarce internetowej (np. Google Chrome lub Mozilla Firefox). Zobacz, jak strona wygląda przed rozpoczęciem pracy.
3. Otwórz narzędzia deweloperskie w przeglądarce, wciskając klawisz F12 na klawiaturze. Wybierz zakładkę *Console*, aby widzieć ewentualne komunikaty o błędach.
4. Otwórz plik `script.js` w edytorze kodu. Odszukaj komentarz `// Twoje rozwiazanie` lub ponumerowane komentarze wskazujące miejsce wpisania kodu.
5. Napisz wymagany kod JavaScript, zapisz plik za pomocą skrótu Ctrl+S i odśwież stronę w przeglądarce (klawisz F5).
6. Sprawdź działanie interfejsu: kliknij przycisk usuwania lub podmiany i upewnij się, że element znika lub zmienia się zgodnie z poleceniem.
7. Jeśli zadanie działa poprawnie, porównaj swój kod z plikiem w folderze `rozwiazanie/script.js`. Zwróć uwagę na czytelność i nazewnictwo zmiennych.

---

## 3. Cztery wzorce do zadań (zmieniaj tylko ID, klasy i teksty)

### Wzorzec A — zamknięcie banera: `remove()` + status + `disabled`
```javascript
przycisk.addEventListener('click', () => {
  if (baner) {
    baner.remove();
    status.textContent = 'Komunikat potwierdzający z instrukcji';
    przycisk.disabled = true;
  }
});
```

### Wzorzec B — przeniesienie elementu: `removeChild()` + `appendChild()`
```javascript
przycisk.addEventListener('click', () => {
  const element = listaZrodlowa.firstElementChild;
  if (element) {
    const przeniesiony = listaZrodlowa.removeChild(element);
    przeniesiony.classList.add('klasa-z-instrukcji');
    listaDocelowa.appendChild(przeniesiony);
  }
});
```

### Wzorzec C — edycja w miejscu: `replaceWith()`
```javascript
// Przy edycji zawsze pobierz bieżący element od nowa:
const stary = document.getElementById('id-z-instrukcji');
const nowy = document.createElement('input');
nowy.type = 'number';
nowy.value = 4500;
stary.replaceWith(nowy);
```

### Wzorzec D — lista z delegacją: `closest` + `remove` / `replaceWith` + `replaceChildren`
```javascript
lista.addEventListener('click', (event) => {
  const btnUsun = event.target.closest('.btn-usun');
  if (btnUsun) {
    const wiersz = btnUsun.closest('li');
    if (wiersz) {
      wiersz.remove();
      aktualizujLicznikLubSume();
    }
    return;
  }

  const btnZmien = event.target.closest('.btn-status');
  if (btnZmien) {
    const odznaka = btnZmien.closest('li').querySelector('.status-odznaka');
    const nowa = document.createElement('span');
    nowa.className = 'status-odznaka status-zamowiony';
    nowa.textContent = 'Tekst z instrukcji';
    odznaka.replaceWith(nowa);
  }
});

przyciskCzysc.addEventListener('click', () => {
  lista.replaceChildren();
  aktualizujLicznikLubSume();
});
```

Przeliczanie sumy z atrybutu `data-koszt`:
```javascript
let suma = 0;
lista.querySelectorAll('.pozycja').forEach((p) => {
  const wartosc = parseFloat(p.dataset.koszt);
  if (!isNaN(wartosc)) {
    suma += wartosc;
  }
});
polePodsumowania.textContent = 'Prefiks: ' + suma.toFixed(2) + ' PLN';
```

---

## 4. Dostępność cyfrowa (a11y) przy usuwaniu elementów

Gdy tworzysz interfejsy usuwające lub podmieniające treści, stosuj następujące zasady dostępności:

1. **Czytelne etykiety przycisków:** Każdy przycisk usuwający powinien mieć jednoznaczny tekst (np. `Usuń pozycję`) lub atrybut `aria-label="Usuń pozycję z listy"`, jeśli przycisk zawiera wyłącznie ikonę.
2. **Informacja o stanie:** Jeśli usunięcie elementu powoduje, że lista staje się pusta, wyświetl czytelny komunikat tekstowy (np. `Brak aktywnych zleceń`), aby użytkownik czytnika ekranu wiedział, że lista nie uległa awarii.
3. **Kontrast i widoczność:** Przyciski usuwania powinny być wyraźnie odróżnialne od tła strony, a elementy podmieniane nie powinny powodować gwałtownego przeskakiwania treści na ekranie.
