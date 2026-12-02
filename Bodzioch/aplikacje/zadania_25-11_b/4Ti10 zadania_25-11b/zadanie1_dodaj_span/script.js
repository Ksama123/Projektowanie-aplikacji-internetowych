// Twoje rozwiazanie
const kontener = document.querySelector("#container")
const btn = document.querySelector("#addBtn")
btn.addEventListener("click", function(){
    const span = document.createElement('span')
    span.textContent = "OK "
    span.style.fontWeight = "bold"
    kontener.appendChild(span)
})