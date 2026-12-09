// Twoje rozwiazanie
const wynik = document.querySelector("#wynik")
const kwota = document.querySelector("#kwota")
const raty = document.querySelector("#raty")
const btn = document.querySelector("#podziel")

btn.addEventListener("click", function(){
    let naszaKwota = kwota.value
    let naszeRaty = raty.value 
    if(naszaKwota>0 && (naszeRaty>2 && naszeRaty<13)){
        let zwyklaRata = (naszaKwota/naszeRaty).toFixed(2)
        let ostatniaRata = (naszaKwota- zwyklaRata*(naszeRaty-1)).toFixed(2)
        wynik.textContent = `Rata: ${zwyklaRata} zł. Ostatnia rata: ${ostatniaRata} zł`
    }else
        wynik.textContent = "Uzupełnij kwotę i liczbę rat."
})