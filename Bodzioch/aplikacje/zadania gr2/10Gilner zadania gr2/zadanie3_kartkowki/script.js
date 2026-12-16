// Twoje rozwiazanie
const wynik = document.querySelector("#wynik")
const btn = document.querySelector("#oblicz")
const k1 = document.querySelector("#k1")
const k2 = document.querySelector("#k2")
const k3 = document.querySelector("#k3")
btn.addEventListener("click", function(){
let ocena1 = Number(k1.value)
let ocena2 = Number(k2.value)
let ocena3 = Number(k3.value)
if(ocena1<1 || ocena1>6 || ocena2<1 || ocena2>6 || ocena3<1 || ocena3>6){
    wynik.textContent = "Uzupełnij 3 oceny"
    wynik.classList.remove("slabo")
}
else{
    let avg = (ocena1+ocena2+ocena3)/3
    if(avg<2){
        wynik.classList.add("slabo")
        wynik.textContent = `Średnia: ${avg.toFixed(2)}`
    }else{
        wynik.classList.remove("slabo")
        wynik.textContent = `Średnia: ${avg.toFixed(2)}`
    }
}
})
