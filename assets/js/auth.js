document.querySelectorAll("[data-password-toggle]").forEach(button=>{
 const input=button.parentElement.querySelector("input");
 if(!input)return;
 button.addEventListener("click",()=>{
  const show=input.type==="password";
  input.type=show?"text":"password";
  button.textContent=show?"Masquer":"Afficher";
  button.setAttribute("aria-label",show?"Masquer le mot de passe":"Afficher le mot de passe");
 });
});

const loginForm=document.querySelector("#login-form");
const signupForm=document.querySelector("#signup-form");
const feedback=document.querySelector("#form-feedback");

function showFeedback(message){
 if(feedback)feedback.textContent=message;
}

if(loginForm){
 loginForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!loginForm.reportValidity())return;
  showFeedback("Maquette de démonstration : aucune connexion réelle n’est effectuée et aucune donnée n’est envoyée.");
 });
}

if(signupForm){
 signupForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!signupForm.reportValidity())return;
  const password=signupForm.elements.password.value;
  const confirmation=signupForm.elements.password_confirm.value;
  if(password.length<8){showFeedback("Le mot de passe doit contenir au moins 8 caractères.");return;}
  if(password!==confirmation){showFeedback("Les deux mots de passe ne correspondent pas.");return;}
  showFeedback("Maquette de démonstration : vos informations ne sont pas enregistrées. L’inscription sera activée après le raccordement du backend.");
 });
}

document.querySelectorAll("[data-demo-link]").forEach(link=>link.addEventListener("click",event=>{
 event.preventDefault();
 showFeedback("La récupération du mot de passe n’est pas encore disponible dans cette maquette.");
}));