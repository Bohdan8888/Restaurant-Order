const form = document.querySelector(".registration-form");
const errorsmes = document.querySelector(".username-error");
const errorPassword = document.querySelector(".password-error");
const errorConfirm = document.querySelector(".confirm-error");
const errorAgreement = document.querySelector(".agreement-error");
const errorEmail = document.querySelector(".email-error");

const styleErrorName = document.querySelector("#username");
const styleErrorEmail = document.querySelector("#email");
const styleErrorPassword = document.querySelector("#password");
const styleErrorConfirm = document.querySelector("#confirm-password");
const styleErrorAgreement = document.querySelector("#checkbox");


export function initRegistration() {
 form.addEventListener("submit", formSubmit);
 
}



const formSubmit = (event) =>{
 event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.username = data.username.trim();
  data.email = data.email.toLowerCase().trim();
  data.agreement = Boolean(data.agreement);
}
