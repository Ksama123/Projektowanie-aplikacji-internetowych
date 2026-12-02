// Zadanie 3: Dynamiczna edycja stawki lokalu za pomocą element.replaceWith()

// 1. Pobierz referencje do elementów DOM
const btnEdytujCene = document.getElementById('btn-edytuj-cene');
const btnZatwierdzCene = document.getElementById('btn-zatwierdz-cene');
const komunikatCeny = document.getElementById('komunikat-ceny');

let poleEdycji = null;

// 2. Obsłuż kliknięcie w przycisk "Edytuj stawkę"
btnEdytujCene.addEventListener('click', () => {
  // TODO: Pobierz bieżący element #cena-lokalu
  // TODO: Odczytaj wartość liczbową (parseInt) z tekstu
  // TODO: Utwórz element input (type="number", class="pole-ceny")
  // TODO: Zastąp element ceny nowo utworzonym polem za pomocą replaceWith()
  // TODO: Ukryj btnEdytujCene i pokaż btnZatwierdzCene
  const cenaTekst = document.querySelector("#cena-lokalu")
  let cenaLiczba = parseInt(cenaTekst.value)
  if(cenaLiczba<=10){
    const cenaElement = document.createElement('cenaElement')
    cenaElement.type = "number"
    cenaElement.classList.add("pole-ceny")
    cenaElement.value = cenaLiczba
  }else{
    const cenaElement = document.createElement('cenaElement')
    cenaElement.type = "number"
    cenaElement.classList.add("pole-ceny")
    cenaElement.value = 4500
  }
  cenaTekst.replaceWith(poleEdycji)
  btnEdytujCene.style.display = 'none'
  btnZatwierdzCene.style.display = 'inline-block'
  komunikatCeny.value = ""
});

// 3. Obsłuż kliknięcie w przycisk "Zatwierdź nową cenę"
btnZatwierdzCene.addEventListener('click', () => {
  // TODO: Pobierz wartość z poleEdycji i przekonwertuj na liczbę
  // TODO: Utwórz nowy element span (id="cena-lokalu", textContent="... PLN netto")
  // TODO: Zastąp poleEdycji nowym spanem za pomocą replaceWith()
  // TODO: Ukryj btnZatwierdzCene i pokaż btnEdytujCene
  // TODO: Wyświetl komunikat sukcesu w polu komunikatCeny
  poleEdycjiInt = parseInt(poleEdycji.value)
  
});
