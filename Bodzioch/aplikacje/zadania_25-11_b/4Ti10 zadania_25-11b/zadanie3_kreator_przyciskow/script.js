// Twoje rozwiazanie
const btn = document.querySelector("#createBtn")
const pole = document.querySelector("#labelInput")
const kontener = document.querySelector("#container")
btn.addEventListener("click", function(){
    const button = document.createElement('button')
    button.textContent = pole.value
    button.style.margin = "5px"
    kontener.appendChild(button)
    pole.value = ""
})