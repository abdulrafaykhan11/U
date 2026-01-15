let nav = document.querySelector(".navbar")
window.addEventListener("scroll"  , () => {
    if(window.scrollY > 20){
        nav.classList.add("scrolled")
    }
    else{
        nav.classList.remove("scrolled")
    }
})

let form = document.querySelector("form")
let user = document.querySelector("#name")
let nameError = document.querySelector(".nameError")
let mail = document.querySelector("#mail")
let mailError = document.querySelector(".mailError")
let address = document.querySelector("#address")
let addError = document.querySelector(".addError")
form.addEventListener("submit" , (e) => {
    e.preventDefault()
let valid = true

    if(user.value.trim()  === ""){
        user.classList.add("error")
        user.classList.remove("success")
        nameError.textContent = "Enter Valid Name"
        valid =  false
    }
    else{
        user.classList.add("success")
        user.classList.remove("error")
        nameError.textContent = ""
    }
let email = mail.value
    let pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if(!pattern.test(email)){
        mail.classList.add("error")
        mail.classList.remove("success")
        mailError.textContent = "Invalid Email"
        valid = false
    }
    else{
        mail.classList.add("success")
        mail.classList.remove("error")
        mailError.textContent = ""
    }
    if(address.value.trim() === ""){
        address.classList.add("error")
        address.classList.remove("success")
        addError.textContent = "Address Is Not Valid"
        valid = false
    }
    else{
        address.classList.add("success")
        address.classList.remove("error")
        addError.textContent = ""
    }
    if(valid){
    alert("Filled")
    form.reset()
}
})
