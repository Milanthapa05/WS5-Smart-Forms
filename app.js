// Select form elements

const form = document.getElementById("signupForm")
const resultBox = document.getElementById("resultBox")

const nameInput = document.getElementById("name")
const emailInput = document.getElementById("email")
const phoneInput = document.getElementById("phone")

// Error text elements

const nameError = document.getElementById("nameError")
const emailError = document.getElementById("emailError")
const phoneError = document.getElementById("phoneError")

function validateSignupForm(){

// DEBUG COMMENT
// This function validates user input before form submission

let isValid = true

if(nameInput.value.trim() === ""){

nameError.textContent = "Full name is required"
nameInput.classList.add("input-error")
isValid = false

}else{

nameError.textContent = ""
nameInput.classList.remove("input-error")

}

if(emailInput.value.trim() === ""){

emailError.textContent = "Email is required"
emailInput.classList.add("input-error")
isValid = false

}else{

emailError.textContent = ""
emailInput.classList.remove("input-error")

}

return isValid

}

// FORM SUBMIT EVENT

form.addEventListener("submit", function(event){

event.preventDefault()

if(validateSignupForm()){
handleUserRegistration()
}

})

// SUCCESS HANDLER

function handleUserRegistration(){

// DEBUG NOTE
// Handles successful form submission

const name = nameInput.value
const email = emailInput.value


// DEBUG NOTE:
// Using template literal for cleaner dynamic message

resultBox.textContent = `User ${name} registered successfully with email ${email}`



resultBox.classList.remove("error-message")
resultBox.classList.toggle("success-message")


setTimeout(function(){

resultBox.classList.remove("success-message")
resultBox.textContent = ""

},5000)

saveDraft()

}

// AUTOSAVE FUNCTION

function saveDraft(){

const formData = {

name: nameInput.value,
email: emailInput.value,
phone: phoneInput.value

}

localStorage.setItem("signupDraft", JSON.stringify(formData))

console.log("Saved Draft")

}

// RESTORE SAVED DATA

function restoreDraft(){

const savedData = localStorage.getItem("signupDraft")

if(savedData){

const data = JSON.parse(savedData)

nameInput.value = data.name || ""
emailInput.value = data.email || ""
phoneInput.value = data.phone || ""

console.log("Restored Draft")

}

}

restoreDraft()

// PHONE NORMALIZATION

phoneInput.addEventListener("blur", function(){

// DEBUG FIX
// Remove spaces from phone number

let phone = phoneInput.value
phone = phone.replace(/\s+/g,"")

phoneInput.value = phone

})