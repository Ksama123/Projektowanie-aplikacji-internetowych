# Algorytmy i przepisy: Zagadnienia uzupełniające JavaScript (INF.03)
### Przewodnik „krok po kroku” po rzadszych zagadnieniach egzaminacyjnych

Ten dokument stanowi uzupełnienie [głównego przewodnika po archetypach](algorytmy_rozwiazywania_archetypow.md). Zawiera przystępne „przepisy” na zagadnienia, które pojawiają się w arkuszach rzadziej lub stanowią elementy zadań rozszerzonych oraz pytań testowych kwalifikacji **INF.03**.

Wszystkie procedury realizują sprawdzoną zasadę **W-P-O-W**:
**W**yszukaj (pobierz referencję) → **P**obierz i przekształć → **O**blicz / Zdecyduj → **W**yświetl.

---

## 1. Operacje na dacie i czasie (Obiekt `Date`)
*(Częsty motyw w rezerwacjach: doba hotelowa, pole namiotowe, wiek klienta, wypożyczalnia)*

### Co ma się wydarzyć?
Użytkownik wybiera z kalendarza datę przyjazdu i wyjazdu. Skrypt sprawdza poprawność (wyjazd nie może być wcześniejszy niż przyjazd), oblicza liczbę dób i mnoży ją przez stawkę dzienną.

### Przepis krok po kroku:
1. **Wyszukaj elementy (pobierz referencje):**
   - Pobierz referencję do pól daty: `<input type="date" id="dataOd">` i `dataDo`.
   - Pobierz referencję do akapitu wyniku.
2. **Pobierz i przekształć na obiekty daty:**
   - Utwórz obiekty: `const dataStart = new Date(poleOd.value);` oraz `const dataKoniec = new Date(poleDo.value);`.
   - Pobierz czas w milisekundach: `const msStart = dataStart.getTime();` oraz `const msKoniec = dataKoniec.getTime();`.
3. **Sprawdź warunki logiczne (Walidacja):**
   - *Jeśli* któreś pole jest puste: wyświetl komunikat „Wybierz obie daty”.
   - *Jeśli* `msKoniec < msStart`: wyświetl błąd „Data wyjazdu nie może być wcześniejsza niż przyjazdu”.
4. **Oblicz różnicę dób:**
   - Odejmij czasy: `const roznicaMs = msKoniec - msStart;`.
   - Przelicz milisekundy na doby: podziel przez `1000 * 60 * 60 * 24` (czyli 86 400 000 ms w dobie):
     `const doby = Math.round(roznicaMs / (1000 * 60 * 60 * 24));`.
5. **Wyświetl wynik:**
   - Wypisz liczbę dób oraz całkowity koszt (np. `doby * cenaZaDobe`).

> **Pułapka CKE:** Metoda `data.getMonth()` numeruje miesiące **od 0 do 11** (styczeń to 0, grudzień to 11). Jeśli zadanie wymaga wypisania numeru miesiąca, zawsze dodaj jeden: `data.getMonth() + 1`.

---

## 2. Czasomierze i automatyzacja (`setTimeout`, `setInterval`)
*(Automatyczna karuzela zdjęć, znikające banery, zegary)*

### Co ma się wydarzyć?
- **Wariant A (Opóźnienie):** Po kliknięciu „Zapisz” pojawia się zielony komunikat, który samoczynnie znika po 4 sekundach.
- **Wariant B (Cykliczny pokaz):** Zdjęcie w galerii zmienia się automatycznie co 3 sekundy.

### Przepis krok po kroku (Wariant A – Samoczynnie znikający komunikat):
1. **Wyszukaj komunikat (pobierz referencję):**
   - Pobierz referencję do bloku powiadomienia.
2. **Pokaż powiadomienie:**
   - Ustaw styl widoczności: `komunikat.style.display = "block";` lub dodaj klasę.
3. **Ustaw odliczanie (`setTimeout`):**
   - Wywołaj funkcję z opóźnieniem:
     ```javascript
     setTimeout(function() {
         komunikat.style.display = "none";
     }, 4000); // 4000 ms = 4 sekundy
     ```

### Przepis krok po kroku (Wariant B – Automatyczna zmiana slajdów):
1. **Uruchom cykl (`setInterval`):**
   - Zadeklaruj globalny identyfikator timera:
     ```javascript
     const timer = setInterval(nastepneZdjecie, 3000); // co 3 sekundy wywołaj funkcję
     ```
2. **Opcjonalne zatrzymanie (`clearInterval`):**
   - Jeśli arkusz wymaga, by po najechaniu myszką na galerię slajdy przestały się zmieniać:
     - Przypisz zdarzenie `onmouseover`: `clearInterval(timer);`.

---

## 3. Zdarzenia myszy, fokusu i wprowadzania na żywo (`hover`, `blur`, `input`)
*(Podświetlanie pól formularza, reakcja na opuszczenie pola, dynamiczny przelicznik)*

### Co ma się wydarzyć?
- Gdy kursor myszy wejdzie na pole tekstowe (lub pole zyska fokus) -> pole zyskuje żółte tło.
- Gdy użytkownik opuści pole (`blur`) -> skrypt sprawdza, czy pole nie jest puste; jeśli puste, dodaje czerwone obramowanie.
- Gdy użytkownik wpisuje tekst (`input`) -> pod spodem od razu aktualizuje się wyliczona cena (bez klikania przycisku).

### Przepis krok po kroku:
1. **Wyszukaj pole formularza (pobierz referencję):**
   - Pobierz referencję do danego `<input>`.
2. **Obsługa wejścia / fokusu (`focus` lub `mouseover`):**
   - Zmień styl: `pole.style.backgroundColor = "lightyellow";`.
3. **Obsługa opuszczenia / utraty fokusu (`blur` lub `mouseout`):**
   - Przywróć standardowe tło: `pole.style.backgroundColor = "white";`.
   - Sprawdź wartość:
     - *Jeśli* `pole.value.trim() === ""`: ustaw `pole.style.border = "2px solid red";`.
     - *W przeciwnym razie*: ustaw `pole.style.border = "1px solid green";`.
4. **Obsługa dynamicznego przeliczania (`input`):**
   - Zamiast czekać na kliknięcie przycisku, podepnij funkcję pod zdarzenie `input`:
     `poleLiczby.addEventListener("input", przeliczNaZywo);`.

---

## 4. Grafika 2D na elemencie `<canvas>`
*(Rysowanie prostokątów, okręgów, linii i wykresów w przeglądarce)*

### Co ma się wydarzyć?
Na stronie znajduje się element `<canvas id="mojRysunek" width="400" height="300"></canvas>`. Skrypt rysuje na nim zadany kształt (np. niebieski prostokąt i czerwony okrąg).

### Przepis krok po kroku:
1. **Wyszukaj element canvas (pobierz referencję):**
   - Pobierz referencję: `const canvas = document.getElementById("mojRysunek");`.
2. **Pobierz pędzel (kontekst graficzny):**
   - Zawsze wywołaj: `const ctx = canvas.getContext("2d");`.
3. **Rysowanie prostokąta (np. tła):**
   - Wybierz kolor wypełnienia: `ctx.fillStyle = "blue";`.
   - Narysuj prostokąt: `ctx.fillRect(x, y, szerokosc, wysokosc);` (np. `ctx.fillRect(10, 10, 100, 50);`).
4. **Rysowanie okręgu / koła:**
   - Zacznij nową ścieżkę: `ctx.beginPath();`.
   - Zdefiniuj łuk: `ctx.arc(srodekX, srodekY, promien, 0, 2 * Math.PI);` (np. `ctx.arc(150, 150, 40, 0, 2 * Math.PI);`).
   - Pokoloruj krawędź lub wnętrze:
     - Wnętrze: `ctx.fillStyle = "red"; ctx.fill();`.
     - Obrys: `ctx.strokeStyle = "black"; ctx.stroke();`.
5. **Czyszczenie kanwy:**
   - Jeśli trzeba zresetować rysunek: `ctx.clearRect(0, 0, canvas.width, canvas.height);`.

> **Pułapka CKE:** Rozmiary kanwy (`width`, `height`) należy ustalać w atrybutach HTML znacznika `<canvas>`, a nie w stylach CSS — skalowanie przez CSS rozmywa grafikę!

---

## 5. Wyrażenia regularne (RegEx) i weryfikacja wzorców
*(Sprawdzanie formatu kodu pocztowego, numeru telefonu, trudności hasła)*

### Co ma się wydarzyć?
Użytkownik wpisuje kod pocztowy. Skrypt sprawdza, czy wpis dokładnie odpowiada formatowi dwóch cyfr, myślnika i trzech cyfr (np. `00-950`).

### Przepis krok po kroku:
1. **Wyszukaj pole wejściowe (pobierz referencję):**
   - Pobierz referencję do pola tekstowego oraz akapitu na komunikat.
2. **Pobierz tekst:**
   - `const wpisanyKod = poleTekstu.value.trim();`.
3. **Zdefiniuj wzorzec (RegEx):**
   - Kod pocztowy w Polsce: `const wzorzecKodu = /^\d{2}-\d{3}$/;`.
   - Wyjaśnienie symboli:
     - `^` oznacza początek tekstu, `$` koniec tekstu.
     - `\d{2}` oznacza dokładnie dwie cyfry.
     - `-` oznacza znak myślnika.
     - `\d{3}` oznacza dokładnie trzy cyfry.
4. **Wykonaj test logiczny (`test`):**
   - Wywołaj metodę: `const czyPoprawny = wzorzecKodu.test(wpisanyKod);`.
5. **Wyświetl wynik:**
   - *Jeśli* `czyPoprawny === true`: komunikat zielony „Kod poprawny”.
   - *W przeciwnym razie*: komunikat czerwony „Niepoprawny format (wymagany: XX-XXX)”.

---

## 6. Standardowe okna dialogowe (`alert`, `confirm`, `prompt`)
*(Komunikaty ostrzegawcze, potwierdzenie usunięcia, szybkie wprowadzanie danych)*

### Co ma się wydarzyć?
Użytkownik klika przycisk „Wyczyść koszyk” / „Usuń dane”. Przed wykonaniem akcji pojawia się okienko pytające: „Czy na pewno chcesz usunąć?”. Operacja wykonuje się tylko po kliknięciu „OK”.

### Przepis krok po kroku:
1. **Wywołaj okno potwierdzenia (`confirm`):**
   - Zapisz decyzję użytkownika do zmiennej logicznej:
     ```javascript
     const zgoda = confirm("Czy na pewno chcesz usunąć te dane?");
     ```
2. **Sprawdź decyzję (`true` / `false`):**
   - *Jeśli* `zgoda === true`:
     - Wykonaj usunięcie / reset formularza.
     - Opcjonalnie wyświetl informację: `alert("Dane zostały usunięte.");`.
   - *Jeśli* `zgoda === false`:
     - Przerwij operację (użytkownik kliknął „Anuluj”).

---

## 7. Przetwarzanie tablic i ciągów znaków
*(Szukanie wartości maksymalnej/minimalnej, sortowanie, rozbijanie i łączenie tekstów)*

### Co ma się wydarzyć?
Aplikacja ma listę wydatków (lub ocen). Skrypt musi znaleźć największy wydatek, posortować wartości rosnąco lub rozbić wpisany ciąg słów po przecinku.

### Przepis krok po kroku:
1. **Szukanie wartości największej i najmniejszej:**
   - Przygotuj tablicę liczb: `const liczby = [12, 45, 7, 89, 23];`.
   - Skorzystaj z gotowych funkcji matematycznych:
     - Największa: `const max = Math.max(...liczby);`.
     - Najmniejsza: `const min = Math.min(...liczby);`.
2. **Sortowanie liczb (rosnąco):**
   - Użyj metody `.sort()` z funkcją porównującą:
     ```javascript
     liczby.sort((a, b) => a - b); // posortowane od najmniejszej do największej
     ```
   *(Uwaga: samo `liczby.sort()` bez argumentów posortuje liczby alfabetycznie, dając błędny wynik np. 100 przed 20!)*
3. **Rozbijanie tekstu na tablicę (`split`):**
   - Jeśli użytkownik wpisał w pole tekst `Warszawa, Kraków, Gdańsk`:
     ```javascript
     const miasta = pole.value.split(","); // tworzy tablicę z 3 elementów
     ```
4. **Łączenie tablicy w jeden czytelny tekst (`join`):**
   - `const tekstDoWyswietlenia = miasta.join(" | ");`.

---

## 8. Trwała pamięć przeglądarki (`localStorage`)
*(Częsty temat w części teoretycznej i zadaniach zaawansowanych)*

### Co ma się wydarzyć?
Użytkownik wybiera motyw strony (ciemny lub jasny). Skrypt zapisuje wybór w przeglądarce, dzięki czemu po odświeżeniu witryny motyw zostaje zachowany.

### Przepis krok po kroku:
1. **Zapisanie wartości do pamięci:**
   - `localStorage.setItem("motyw", "ciemny");`.
2. **Odczytanie wartości po wejściu na stronę:**
   - `const zapisanyMotyw = localStorage.getItem("motyw");`.
3. **Zastosowanie odczytanych ustawień:**
   - *Jeśli* `zapisanyMotyw === "ciemny"`:
     - Wyszukaj element `<body>` i nadaj mu klasę ciemnego motywu.
4. **Usunięcie wartości (np. po wylogowaniu):**
   - `localStorage.removeItem("motyw");` lub `localStorage.clear();`.

---

## Podsumowanie: Gdzie uczeń znajdzie te narzędzia na egzaminie?

Arkusz egzaminacyjny CKE **zawsze zawiera na ostatnich stronach tabelę z wybranymi metodami i polami DOM**. Uczeń nie musi pamiętać dokładnych liter w nazwach metod — jeśli zna powyższą **logikę krok po kroku**, wystarczy, że odszuka w tabelce odpowiadającą jej nazwę funkcji (`arc`, `getTime`, `setTimeout`, itp.).
