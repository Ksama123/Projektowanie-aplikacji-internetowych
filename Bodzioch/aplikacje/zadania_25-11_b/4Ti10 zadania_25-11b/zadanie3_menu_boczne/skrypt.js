// Twoje rozwiazanie
const otworz = document.querySelector("#btnOpen")
const menu = document.querySelector("#sideMenu")
const zamknij = document.querySelector("#btnClose")
const tlo = document.querySelector("#overlay")
otworz.addEventListener("click", function(){
    menu.classList.add("open")
    tlo.classList.add("open")
})
zamknij.addEventListener("click", function(){
    menu.classList.remove("open")
    tlo.classList.remove("open")
})