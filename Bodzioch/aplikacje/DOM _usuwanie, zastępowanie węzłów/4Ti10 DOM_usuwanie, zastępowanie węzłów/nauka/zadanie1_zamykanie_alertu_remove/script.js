// Zadanie 1: Zamykanie powiadomienia systemowego za pomocą element.remove()

// 1. Pobierz referencje do elementów DOM
const btnZamknijAlert = document.getElementById('btn-zamknij-alert');
const komunikatAlert = document.getElementById('komunikat-alert');
const statusSystemu = document.getElementById('status-systemu');

// 2. Zarejestruj zdarzenie click na przycisku zamykania
btnZamknijAlert.addEventListener('click', () => {
  // TODO: Sprawdź czy komunikatAlert istnieje w dokumencie
  // TODO: Usuń komunikatAlert z drzewa DOM za pomocą metody remove()
  // TODO: Ustaw textContent pola statusSystemu na odpowiedni komunikat
  // TODO: Zablokuj przycisk btnZamknijAlert (disabled = true)
  if(komunikatAlert){
    komunikatAlert.remove()
    statusSystemu.textContent = "Powiadomienie techniczne zostało pomyślnie usunięte z widoku"
    btnZamknijAlert.disabled
  }
});
