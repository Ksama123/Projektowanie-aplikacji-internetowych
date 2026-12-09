// Twoje rozwiazanie
const wynik = document.querySelector("#wynik")
const rozmiarA = document.querySelector("#rozmiarA")
const sztukiA = document.querySelector("#sztukiA")
const ubezpieczenieA = document.querySelector("#ubezpieczenieA")
const rozmiarB = document.querySelector("#rozmiarB")
const sztukiB = document.querySelector("#sztukiB")
const ubezpieczenieB = document.querySelector("#ubezpieczenieB")
const btn = document.querySelector("#porownaj")
btn.addEventListener("click", function(){
    let cenaA = rozmiarA.value*sztukiA.value + Number(ubezpieczenieA.value)
    let cenaB = rozmiarB.value*sztukiB.value + Number(ubezpieczenieB.value)
    if(cenaA==cenaB){
        wynik.textContent = `Obie paczki kosztują tyle samo: ${cenaA} zł`
    } else if(cenaA>cenaB){
        let roznica = cenaA-cenaB
        wynik.textContent = `Tańsza jest paczka B różnica ${roznica} zł`
    }else if(cenaB>cenaA){
        let roznica = cenaB-cenaA
        wynik.textContent = `Tańsza jest paczka A różnica ${roznica} zł`
    }else if(rozmiarA.value < 1 || sztukiA.value < 1 || rozmiarB < 1 || sztukiB < 1){
        wynik.textContent = "Uzupełnij obie paczki."
    }
})