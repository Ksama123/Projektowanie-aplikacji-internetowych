# Tworzenie i usuwanie węzłów DOM

W działach [`12`](../12_selektory_tresc/)–[`15`](../15_classList/) strona już miała znaczniki. Skrypt tylko je znajdował i zmieniał. Teraz skrypt **dokłada** nowy `p`, `li` albo `div` albo je **usuwa**.

```js
const p = document.createElement("p");
p.textContent = "Nowy akapit";
p.classList.add("box");
document.querySelector("#container").appendChild(p);
```

`createElement` daje węzeł **tylko w pamięci**. Dopóki nie włożysz go do rodzica przez `appendChild` albo `prepend`, na stronie nic nie widać. To najczęstsza pomyłka: uczeń tworzy element i zapomina go wstawić.

Skrypt ładujesz z `defer` albo na końcu `body`. Treść nowego węzła ustawiasz przez `textContent`, nie przez `innerHTML`.

---

## 1. Budowa węzła

Najpierw tworzysz element: `document.createElement("li")`. Nazwę tagu piszesz małymi literami.

Potem dajesz treść: `textContent`. Na starcie nie składasz HTML-a w stringu.

Wygląd ustawiasz klasą (`classList.add` z działu 15) albo pojedynczym `style`, jeśli w CSS nie ma gotowej klasy.

Na końcu wstawiasz węzeł do rodzica, który już jest na stronie (`#lista`, `#container`).

---

## 2. Budowa drzewa (rodzic + dzieci)

Często jeden wiersz listy to nie sam `li` z tekstem, tylko **małe drzewo**: `li` trzyma `span` (nazwa) i `button` („Usuń”). Kolejność `appendChild` decyduje o kolejności na stronie.

```js
const li = document.createElement("li");
const nazwa = document.createElement("span");
nazwa.textContent = pole.value;
const usun = document.createElement("button");
usun.textContent = "Usuń";

li.appendChild(nazwa);   // najpierw dziecko do li
li.appendChild(usun);    // potem kolejne dziecko do tego samego li
lista.appendChild(li);   // dopiero gotowe drzewo do listy na stronie
```

**Po co:** napis i przycisk należą do jednego wiersza; bez zagnieżdżenia przycisk wylądowałby obok `li`, a nie w środku. **Typowa pomyłka:** zrobić `lista.appendChild(li)` i osobno `lista.appendChild(usun)` — przycisk nie jest w wierszu. Albo odwrotna kolejność dzieci, gdy HTML ma mieć najpierw tekst, potem przycisk.

### Wiersz tabeli: `tr` + kilka `td`

Wiersz budujesz tak samo jak drzewo: najpierw `tr`, potem w pętli (albo kolejno) komórki `td`, każdą dokładasz do `tr`, a gotowy `tr` do `tbody`.

```js
const tr = document.createElement("tr");
const pola = [osoba.imie, osoba.nazwisko, osoba.wiek];
pola.forEach(function (tekst) {
  const td = document.createElement("td");
  td.textContent = tekst;
  tr.appendChild(td);
});
tbody.appendChild(tr);
```

**Po co:** jedna osoba = jeden wiersz; kolumny muszą zostać w `tr`, nie jako luźne `td` w `tbody`. **Typowa pomyłka:** `appendChild(td)` prosto do tabeli — przeglądarka może „naprawić” DOM, ale struktura przestaje być przewidywalna, a style wiersza nie złapią komórek.

---

## 3. Wstawianie (na rodzicu)

| Metoda | Gdzie ląduje dziecko |
| ------ | -------------------- |
| `appendChild(el)` | na końcu |
| `append(el)` | na końcu; można kilka naraz |
| `prepend(el)` | na początku |
| `insertBefore(nowy, sąsiad)` | przed wskazanym dzieckiem |

`appendChild` i `append` na zajęciach robią prawie to samo: nowy element ląduje na dole listy. `prepend` ląduje na górze — tak dodajesz „najnowszy wpis na początku”. `insertBefore` potrzebuje sąsiada, przed którym wstawiasz; na sprawdzianie rzadziej.

---

## 4. Usuwanie

```js
element.remove();
rodzic.removeChild(dziecko);
rodzic.lastElementChild.remove();
```

`element.remove()` zdejmuje ten konkretny węzeł ze strony. `lastElementChild.remove()` kasuje ostatnie dziecko rodzica — przycisk „Usuń ostatni”.

### Delegacja na liście vs nasłuch na świeżym przycisku

Są dwa poprawne sposoby, żeby „Usuń” działało na wierszach, których jeszcze nie było w HTML.

**Delegacja (dział 13).** Jedno `addEventListener("click", …)` wieszasz na `#lista` (albo `#container`). W funkcji sprawdzasz `e.target` — czy kliknięto przycisk / kafelek — i wołasz `remove` na właściwym węźle (często `e.target.closest("li")` albo `e.target.parentElement`). Nowe dzieci **nie potrzebują** własnego nasłuchu: zdarzenie i tak bąbelkuje do rodzica.

**Nasłuch na świeżo utworzonym przycisku.** Tuż po `createElement("button")`, zanim (albo zaraz po) `appendChild`, wołasz `usun.addEventListener("click", function () { li.remove(); })`. Ten konkretny przycisk ma własną funkcję. Działa dobrze, gdy budujesz drzewo `li` + `button` i chcesz w zamknięciu (`closure`) trzymać uchwyt do `li`.

**Po co:** oba rozwiązania kasują wiersz; delegacja skaluje się przy wielu elementach i jednym miejscu logiki, bezpośredni nasłuch jest prostszy, gdy przycisk i wiersz powstają w tej samej funkcji. **Typowa pomyłka:** wieszać `click` tylko na istniejących w HTML przyciskach i zapominać o nowych — albo polegać na `innerHTML +=`, które zrywa wcześniejsze nasłuchy (patrz niżej).

Wyczyszczenie wszystkich dzieci: pętla `while (box.firstChild) box.firstChild.remove()`. Wolno też jednorazowo `box.innerHTML = ""`, bo i tak znikają węzły. Tego `innerHTML = ""` nie myl z dokładaniem przez `innerHTML +=`.

---

## 5. `innerHTML` vs `createElement`

`kontener.innerHTML += "<div>…</div>"` parsuje HTML od nowa i **zrywa** wcześniej podpięte `addEventListener` wewnątrz kontenera. Przyciski „Usuń” na starych kafelkach przestają działać. Do nowych węzłów używasz `createElement` i `appendChild`.

`textContent` na nowym elemencie nie uruchamia HTML-a z pola ucznia. To ważne, gdy treść pochodzi z inputu.

---

## 6. Jaki problem, jakie narzędzie

Gdy potrzebujesz jednego nowego napisu, tworzysz element, dajesz `textContent` i wołasz `appendChild`.

Gdy wpis z pola ma wylądować na liście, budujesz `li`, kopiujesz `.value` do `textContent` i czyścisz pole.

Gdy wiersz ma tekst i przycisk, budujesz drzewo: dzieci do `li`, potem `li` do listy.

Gdy dokładasz wiersz tabeli, tworzysz `tr`, w pętli `td`, na końcu `tr` do `tbody`.

Gdy nowy wpis ma być na górze listy, używasz `prepend` zamiast `appendChild`.

Gdy klik w kafelek ma go skasować, wieszasz nasłuch na rodzicu (delegacja) i wołasz `remove` na `e.target` — albo dajesz `addEventListener` bezpośrednio na świeżo utworzonym przycisku.

Gdy przycisk ma zdjąć ostatnią pozycję, bierzesz `lastElementChild` i `remove`.

Stan w tablicy JS i ponowne budowanie całej listy od zera jest w dziale 17. Tu dokładsz jeden węzeł albo go usuwasz, bez tablicy jako źródła prawdy.
