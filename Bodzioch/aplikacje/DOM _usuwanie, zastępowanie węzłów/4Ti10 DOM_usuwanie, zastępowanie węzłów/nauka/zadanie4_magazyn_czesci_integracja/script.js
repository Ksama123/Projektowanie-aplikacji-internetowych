// Zadanie 4: Zarządzanie spisem magazynowym — integracja usuwania, podmiany i czyszczenia

// 1. Pobierz referencje do elementów DOM
const listaCzesci = document.getElementById('lista-czesci');
const btnWyczyscListe = document.getElementById('btn-wyczysc-liste');
const licznikCzesci = document.getElementById('licznik-czesci');

// 2. Funkcja pomocnicza aktualizująca stan licznika pozycji
function aktualizujLicznik() {
  const liczba = listaCzesci.children.length;
  if (liczba > 0) {
    licznikCzesci.textContent = 'Liczba zarejestrowanych podzespołów w magazynie: ' + liczba;
  } else {
    licznikCzesci.textContent = 'Magazyn jest pusty — brak zarejestrowanych podzespołów';
  }
}

// Wywołaj aktualizację na starcie
aktualizujLicznik();

// 3. Obsługa zdarzeń na liście (delegacja zdarzeń)
listaCzesci.addEventListener('click', (event) => {
  // TODO: Sprawdź czy kliknięto przycisk usuwania (.btn-usun)
  // Jeśli tak: znajdź nadrzędny li, usuń go metodą remove() i wywołaj aktualizujLicznik()

  // TODO: Sprawdź czy kliknięto przycisk zmiany statusu (.btn-status)
  // Jeśli tak: znajdź span odznaki (.status-odznaka), utwórz nowy span ze zmienionym statusem i podmień metodą replaceWith()
});

// 4. Obsługa przycisku czyszczenia całej listy
btnWyczyscListe.addEventListener('click', () => {
  // TODO: Wyczyść listę za pomocą metody replaceChildren()
  // TODO: Wywołaj aktualizujLicznik()
});
