document.addEventListener("DOMContentLoaded", () => {

  const loginBtn = document.getElementById("loginBtn");
  const message = document.getElementById("loginMessage");

  loginBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    let comptes = JSON.parse(localStorage.getItem("comptes")) || {};

    if(comptes[username] && comptes[username].password === password){
      localStorage.setItem("currentUser", username);
      message.textContent = "Connexion réussie ! Redirection…";
      setTimeout(() => window.location.href = "index.html", 500);
    } else message.textContent = "Nom d'utilisateur ou mot de passe incorrect.";
  });
});