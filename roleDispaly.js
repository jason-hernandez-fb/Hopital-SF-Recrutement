document.addEventListener("DOMContentLoaded", () => {

  const currentUser = localStorage.getItem("currentUser");
  if(!currentUser){
    // Redirige vers login si pas connecté
    if(window.location.pathname.indexOf("login.html") === -1 && window.location.pathname.indexOf("signup.html") === -1){
      window.location.href = "login.html";
    }
    return;
  }

  const comptes = JSON.parse(localStorage.getItem("comptes")) || {};
  const userData = comptes[currentUser];

  // Affiche le rôle et ID partout où il y a ces spans
  const roleSpans = document.querySelectorAll("#roleDisplay, #roleDisplayForm, #currentStaff");
  roleSpans.forEach(span => {
    span.textContent = `${userData.role} (ID: ${userData.userID})`;
  });
});