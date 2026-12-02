// Twoje rozwiazanie
const wiek = document.querySelector("#ageInput")
const komunikat = document.querySelector("#msgBox")
wiek.addEventListener("blur", function(){
    if(wiek.value=="" || wiek.value <= 0){
        komunikat.classList.remove("warning")
        komunikat.classList.remove("success")
        komunikat.classList.add("error")
        komunikat.textContent = "Błędne dane"
    }else if (wiek.value<18) {
        komunikat.classList.remove("error")
        komunikat.classList.remove("success")
        komunikat.classList.add("warning")
        komunikat.textContent = "Wymagana zgoda rodzica"
    }else if(wiek.value >= 18){
        komunikat.classList.remove("warning")
        komunikat.classList.remove("error")
        komunikat.classList.add("success")
        komunikat.textContent = "Wiek zweryfikowany"
    }
})