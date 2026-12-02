// Twoje rozwiazanie
const wskaznik = document.querySelector("#wskaznik")
const miernik = document.querySelector("#miernik")
const suwak = document.querySelector("#suwakPoziom")
const tekst = document.querySelector("#poziomTekst")
suwak.addEventListener("input", function(){
    wskaznik.style.width = `${suwak.value}%`
    tekst.textContent = `${suwak.value}%`
})