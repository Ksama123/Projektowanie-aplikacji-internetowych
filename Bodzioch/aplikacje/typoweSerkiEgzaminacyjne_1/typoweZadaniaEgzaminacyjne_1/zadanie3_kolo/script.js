// Twoje rozwiazanie
const imie = document.querySelector("#imie")
const telefon = document.querySelector("#telefon")
const btn = document.querySelector("#wyslij")
const zgoda = document.querySelector("#zgoda") 
const wynik = document.querySelector("#wynik")
const blad = document.querySelector("#blad")
btn.addEventListener("click", function(e){
    e.preventDefault()
    if((imie.value).trim() == ""){
        wynik.textContent = ""
        blad.textContent = "Podaj imię i nazwisko."
    } else if((telefon.value).trim().length != 9){
        wynik.textContent = ""
        blad.textContent = "Podaj prawdziwy numer telefonu"
    } else if(zgoda.checked === false){
        wynik.textContent = ""
        blad.textContent = "Musisz wyrazic zgode"
    }else{
        blad.textContent =""
        wynik.textContent = `Wysłano zgłoszenie ${imie.value} ${telefon.value}`
    }
})