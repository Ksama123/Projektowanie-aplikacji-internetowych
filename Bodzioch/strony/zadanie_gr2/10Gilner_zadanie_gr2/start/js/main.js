// Lista bukietu — createElement, przeliczKoszt(), usunKwiat()
const wynik = document.querySelector("#bukiet")
const btn = document.querySelector("#dodajKwiat")
const ilosc = document.querySelector("#sztuki")
const kwiat = document.querySelector("#kwiat")
if(ilosc.value>0 && ilosc.value<16){
    btn.addEventListener("click", function(e){
        e.preventDefault
        const li =  document.createElement('li')
        let cena = kwiat.value
        let sztuki = ilosc.value
        li.textContent = cena*sztuki
        wynik.append(li)
    })
}