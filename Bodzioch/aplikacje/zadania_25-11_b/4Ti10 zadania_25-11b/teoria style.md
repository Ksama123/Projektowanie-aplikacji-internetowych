# Style CSS z JavaScript — `element.style` i `getComputedStyle`

W [`15_classList`](../15_classList/) włączałeś gotowe wyglądy z arkusza (`.active`, `.hidden`). To nadal **pierwszy wybór**, gdy stan ma nazwę i reguły siedzą w CSS.

Ten dział jest o sytuacji, w której wartość **nie da się sensownie zapisać z góry jako klasa**: kolor z `input type="color"`, szerokość paska postępu w procentach z suwaka, rozmiar czcionki wpisany przez użytkownika. Wtedy ustawiasz **konkretną właściwość** na elemencie przez `element.style`.

Szablony ładują `script.js` z `defer` albo na końcu `body`. Na stronę wypisujesz przez `textContent`.

---

## 1. `element.style` — styl **inline**

```js
const pudelko = document.querySelector("#pudelko");
pudelko.style.backgroundColor = "tomato";
pudelko.style.fontSize = "20px";
pudelko.style.width = "50%";
```

`element.style` to obiekt odpowiadający atrybutowi `style="…"` w HTML. To, co zapiszesz tutaj, ma **wyższą konkretność** niż zwykła reguła w `style.css` (z wyjątkiem `!important` w arkuszu — na sali `!important` omijamy).

**Po co:** szybka, jednorazowa albo dynamiczna zmiana wyglądu bez dopisywania setek klas `.kolor-1`, `.kolor-2`…

**Typowa pomyłka:** mylenie `style` z klasami. `pudelko.style.hidden = true` **nie istnieje**. Ukrywanie klasą: `classList.add("hidden")`. Ukrywanie inline (gdy zadanie każe): `pudelko.style.display = "none"`.

---

## 2. CamelCase zamiast myślników

W CSS piszesz `background-color`, `font-size`, `margin-top`. W JS na obiekcie `style` używasz **camelCase**:

| CSS | JavaScript (`element.style`) |
| --- | ---------------------------- |
| `background-color` | `backgroundColor` |
| `font-size` | `fontSize` |
| `margin-top` | `marginTop` |
| `border-radius` | `borderRadius` |
| `z-index` | `zIndex` |

```js
napis.style.fontSize = "18px";
// źle: napis.style.font-size = "18px";  // błąd składni
```

**Po co:** myślnik w nazwie właściwości JS byłby odejmowaniem. CamelCase omija ten problem.

**Typowa pomyłka:** `el.style["font-size"]` czasem zadziała jako dostęp przez string, ale na zajęciach uczysz się formy `fontSize` — jest czytelniejsza i zgodna z dokumentacją DOM.

---

## 3. Wartość to zawsze string z jednostką (gdy CSS jej wymaga)

```js
pasek.style.width = "40%";
pasek.style.width = 40;        // zwykle NIE działa jak oczekujesz
blok.style.marginTop = "12px";
tekst.style.opacity = "0.5";   // opacity jest bez jednostki — i tak jako string
```

Liczby z suwaka (`input.value`) składaj z jednostką:

```js
const px = suwak.value + "px";
podglad.style.fontSize = px;
```

**Po co:** przeglądarka oczekuje tej samej postaci co w CSS. Samo `16` bez `"px"` przy `fontSize` bywa ignorowane.

**Typowa pomyłka:** zapomnieć `"%"` albo `"px"` po wartości z `range` / `number`.

---

## 4. Odczyt `element.style` vs `getComputedStyle`

```js
el.style.color = "navy";
console.log(el.style.color); // to, co SAM ustawiłeś inline (np. "navy")

const wyliczone = getComputedStyle(el);
console.log(wyliczone.color); // rzeczywisty kolor po CSS (często rgb(...))
console.log(wyliczone.width); // np. "200px" — nawet gdy w arkuszu było "50%"
```

- **`el.style.wlasciwosc`** — tylko styl **inline** (z JS albo z atrybutu `style` w HTML). Jeśli kolor pochodzi wyłącznie z `style.css`, `el.style.color` jest **pustym stringiem**.
- **`getComputedStyle(el)`** — styl **wyliczony** (arkusz + dziedziczenie + inline). Zwraca obiekt tylko do **odczytu** — nie ustawiasz przez niego kolorów.

```js
const info = document.querySelector("#info");
const cs = getComputedStyle(document.querySelector("#box"));
info.textContent = "Szerokość na ekranie: " + cs.width;
```

**Po co `getComputedStyle`:** diagnostyka i logika zależna od tego, jak element **naprawdę** wygląda (np. po regułach z CSS), a nie tylko od tego, co ostatnio wpisałeś w JS.

**Typowa pomyłka:** oczekiwać, że `el.style.width` pokaże szerokość z arkusza. Nie pokaże — do tego jest `getComputedStyle`.

---

## 5. Czyszczenie stylu inline

```js
pudelko.style.backgroundColor = "";
// albo
pudelko.style.removeProperty("background-color"); // tu nazwa jak w CSS (z myślnikiem)
```

Pusty string przy `style.wlasciwosc` **usuwa** tę deklarację inline. Zaczyna znowu obowiązywać reguła z arkusza (jeśli jest).

**Po co:** przycisk „Resetuj wygląd” bez przeładowania strony.

**Typowa pomyłka:** ustawić kolor na `"white"` albo `"transparent"` zamiast czyścić — to nadal inline, tylko inna wartość; arkusz może być nadpisany inaczej, niż myślisz.

---

## 6. `cssText` (krótko)

```js
el.style.cssText = "color: white; background-color: #1e4d7b; padding: 8px;";
```

Jednym ruchem ustawiasz kilka deklaracji jak w atrybucie `style`. Nadpisuje **cały** dotychczasowy inline tego elementu.

**Po co:** rzadki skrót przy prototypie. Na sprawdzianie wystarczy zwykle osobne `style.color`, `style.backgroundColor`.

**Typowa pomyłka:** `cssText = "color: red"` kasuje wcześniejsze `style.fontSize` ustawione w innym miejscu skryptu.

---

## 7. Kiedy `classList`, a kiedy `style`

| Sytuacja | Narzędzie |
| -------- | --------- |
| Stan ma nazwę: aktywny, błąd, ukryty, ciemny motyw | **`classList`** + reguły w CSS |
| Wartość z suwaka, color pickera, procent z obliczeń | **`element.style`** |
| Chcesz wiedzieć, jak element wygląda po CSS | **`getComputedStyle`** |

Na sali umowa: **nie zastępuj** działu 15 masowym `style.display` / `style.color` wszędzie. Ten dział uczy świadomego wyjątku: **dynamiczna wartość**.

**Po co ta granica:** w większym projekcie wygląd trzymasz w CSS, a JS przełącza stany albo dopina liczby. Łatwiej utrzymać i ocenić.

---

## 8. Checklist

- Właściwości w JS piszesz camelCase (`backgroundColor`, nie `background-color` jako identyfikator).
- Do `fontSize` / `width` doklejasz jednostkę w stringu (`"px"`, `"%"`), gdy CSS jej potrzebuje.
- `el.style…` to tylko inline; pełny obraz daje `getComputedStyle(el)`.
- Reset: `el.style.wlasciwosc = ""`.
- Stany UI z arkusza nadal robisz `classList` (dział 15).
