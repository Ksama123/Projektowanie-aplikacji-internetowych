// Twoje rozwiazanie
const wynik = document.querySelector("#wynik")
const kostium = document.querySelector("#model")
const dni = document.querySelector("#dni")
const kaucja = document.querySelector("#kaucja")
const btn = document.querySelector("#oblicz")

btn.addEventListener("click", function(){
    let cenaKostium = kostium.value
    let ileDni = dni.value
    if(kaucja.checked)
        cenaKaucji = Number(kaucja.value)
    else
        cenaKaucji = 0
    
    let cenaPrzed = cenaKostium*ileDni
    if(ileDni>3){
        let kwota = (cenaPrzed*0.9) + cenaKaucji
        wynik.textContent = `Do zapłaty: ${kwota} zł`
    }else{
        let kwota = cenaPrzed + cenaKaucji
        wynik.textContent = `Do zapłaty: ${kwota} zł`
    }
})