document.addEventListener("DOMContentLoaded", () => {

  const signupBtn = document.getElementById("signupBtn");
  const message = document.getElementById("signupMessage");

  signupBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if(!username || !password){
      message.textContent = "Veuillez remplir tous les champs.";
      return;
    }

    let comptes = JSON.parse(localStorage.getItem("comptes")) || {};

    if(comptes[username]){
      message.textContent = "Ce nom d'utilisateur existe déjà.";
      return;
    }

    // ID séquentiel
    let nextID = parseInt(localStorage.getItem("nextID")) || 1;

    comptes[username] = {
      password: password,
      role: "MEMBRE",   // rôle par défaut
      userID: nextID
    };

    localStorage.setItem("comptes", JSON.stringify(comptes));
    localStorage.setItem("nextID", nextID + 1);

    localStorage.setItem("currentUser", username);
    message.textContent = "Compte créé avec succès ! Redirection…";

    setTimeout(() => window.location.href = "index.html", 1000);
  });
});