// Twoje rozwiazanie
const mikser = document.querySelector("#mikser")
const kolor = document.querySelector("#btnNeon")
const grubosc = document.querySelector("#btnObram")
const reset = document.querySelector("#btnFabryka")
kolor.addEventListener("click", function(){
    mikser.style.color = "#f00"
})
grubosc.addEventListener("click", function(){
    mikser.style.borderInline = "200px"
})
reset.addEventListener("click", function(){
    mikser.style.color = ""
    mikser.style.borderInline = ""
})