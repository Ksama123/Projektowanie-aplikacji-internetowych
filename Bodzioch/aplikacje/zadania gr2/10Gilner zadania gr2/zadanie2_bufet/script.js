// Twoje rozwiazanie
const wynik = document.querySelector("#wynik")
const blad = document.querySelector("#blad")
const herbata = document.querySelector('#herbata')
const sok = document.querySelector("#sok")
const ciasto = document.querySelector("#ciasto")
const kanapka = document.querySelector("#kanapka")
const btn = document.querySelector("#oblicz")
btn.addEventListener("click", function(){
    if(herbata.checked == false && sok.checked == false && ciasto.checked == false && kanapka.checked == false){
        blad.textContent = "Wybierz co najmniej jeden dodatek."
        wynik.textContent = ""
    }
    else{
        blad.textContent = ""
        if(herbata.checked)
            cenaHerbata = Number(herbata.value)
        else 
            cenaHerbata = 0
        if(sok.checked)
            cenaSok = Number(sok.value)
        else
            cenaSok = 0
        if(ciasto.checked)
            cenaCiasto = Number(ciasto.value)
        else
            cenaCiasto = 0
        if(kanapka.checked)
            cenaKanapka = Number(kanapka.value)
        else
            cenaKanapka = 0
        
        let suma = cenaHerbata+cenaSok+cenaCiasto+cenaKanapka
        if(cenaHerbata>cenaSok && cenaHerbata>cenaCiasto && cenaHerbata>cenaKanapka)
            wynik.textContent = `Suma: ${suma} zł Najdroższy dodatek: Herbata`
        else if(cenaSok>cenaHerbata && cenaSok>cenaCiasto && cenaSok>cenaKanapka)
            wynik.textContent = `Suma: ${suma} zł Najdroższy dodatek: Sok`
        else if(cenaCiasto>cenaHerbata && cenaCiasto>cenaSok && cenaCiasto>cenaKanapka)
            wynik.textContent = `Suma: ${suma} zł Najdroższy dodatek: Ciasto`
        else
            wynik.textContent = `Suma: ${suma} zł Najdroższy dodatek: Kanapka`

    }
})