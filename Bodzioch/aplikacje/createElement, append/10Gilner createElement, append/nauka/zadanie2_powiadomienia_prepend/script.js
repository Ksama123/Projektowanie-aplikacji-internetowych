// Zadanie 2: Strumień alertów logistycznych z metodą prepend()
const inputTresc = document.querySelector('#tresc-alertu');
const btnWyslij = document.querySelector('#btn-wyslij-alert');
const panelAlertow = document.querySelector('#panel-alertow');

btnWyslij.addEventListener('click', () => {
  // Twoje rozwiazanie:
  // KROK 1: Pobierz tekst z inputTresc z użyciem trim().
  //         Jeśli pusty, użyj: "Nowy alert logistyczny: Opóźnienie na trasie tranzytowej S8"
  // KROK 2: Utwórz element <div> za pomocą document.createElement('div') i dodaj mu klasę "karta-alertu"
  // KROK 3: Ustaw atrybut dataset.kod = "ALERT-2026"
  // KROK 4: Utwórz znacznik <span> za pomocą document.createElement('span'), dodaj klasę "etykieta-priorytet" i textContent = "PILNE"
  // KROK 5: Utwórz znacznik <p> za pomocą document.createElement('p') i przypisz do niego textContent pobrany z pola
  // KROK 6: Połącz elementy wewnątrz karty za pomocą metody append()
  // KROK 7: Wstaw kartę na sam początek panelAlertow za pomocą metody prepend()
  // KROK 8: Wyczyść pole tekstowe inputTresc i ustaw na nim fokus (focus())
  let tekst
  if(inputTresc.value.trim()!=""){
    tekst = inputTresc.value.trim()
  }else
    tekst = "Nowy alert logistyczny: Opóźnienie na trasie tranzytowej S8"
  const div = document.createElement('div')
  div.classList.add("karta-alertu")
  div.dataset.kod = "ALERT-2026"
  const span = document.createElement('span')
  span.classList.add("Etykieta-priorytet")
  span.textContent = "PILNE"
  const p = document.createElement('p')
  p.textContent = tekst
  div.append(span, p)
  panelAlertow.prepend(div)
  inputTresc.value = ""
  inputTresc.focus()
});
