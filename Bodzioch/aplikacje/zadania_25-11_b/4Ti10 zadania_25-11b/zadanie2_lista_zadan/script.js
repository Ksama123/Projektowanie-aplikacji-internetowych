// Twoje rozwiazanie
const tresc = document.querySelector("#taskInput")
const btn = document.querySelector("#addBtn")
const lista = document.querySelector("#taskList")
btn.addEventListener("click", function(){
    if(tresc.value!=""){
        const li = document.createElement('li')
        li.textContent = tresc.value
        li.classList.add("task")
        lista.appendChild(li)
        tresc.value = ""
    }
})