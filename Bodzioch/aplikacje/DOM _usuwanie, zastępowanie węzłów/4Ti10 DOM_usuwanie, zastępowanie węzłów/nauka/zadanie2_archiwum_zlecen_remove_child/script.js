// Zadanie 2: Archiwizacja zleceń warsztatowych za pomocą parentElement.removeChild()

// 1. Pobierz referencje do elementów DOM
const listaAktywnych = document.getElementById('lista-aktywnych');
const listaArchiwum = document.getElementById('lista-archiwum');
const btnArchiwizuj = document.getElementById('btn-archiwizuj');
const statusWarsztatu = document.getElementById('status-warsztatu');

// 2. Zarejestruj zdarzenie click na przycisku archiwizacji
btnArchiwizuj.addEventListener('click', () => {
  // TODO: Pobierz pierwsze dziecko z listy aktywnej (firstElementChild)
  // TODO: Usuń je z listy aktywnej za pomocą removeChild() i zachowaj referencję
  // TODO: Dodaj do usuniętego węzła klasę "zlecenie-zrealizowane"
  // TODO: Dołącz usunięty węzeł do listy archiwum za pomocą appendChild()
  // TODO: Jeśli lista aktywnych nie ma już dzieci, wyświetl komunikat i zablokuj przycisk
  const pierwsze = listaAktywnych.firstElementChild
  if(pierwsze){
    const dziecko = listaAktywnych.removeChild(pierwsze)
    dziecko.classList.add("zlecenie-zrealizowane")
    listaArchiwum.appendChild(dziecko)
  }
});
