// Twoje rozwiazanie
const wynik = document.querySelector("#wynik")
const blad = document.querySelector("#blad")
const adres = document.querySelector("#adres")
const powtorka = document.querySelector("#powtorka")
const btn = document.querySelector("#zapisz")
btn.addEventListener("click", function(e){
    e.preventDefault()
    if(adres.value.trim() == "" || powtorka.value.trim() == ""){
        wynik.textContent = ""
        blad.textContent = "Podaj adres e-mail"
    }
    else if(adres.value.trim()===powtorka.value.trim()){
        wynik.textContent = `Zapisano adres : ${adres.value.trim()}`
        blad.textContent = ""
    }
    else{
        wynik.textContent = ""
        blad.textContent = "Adresy e-mail różnią się"
    }
})