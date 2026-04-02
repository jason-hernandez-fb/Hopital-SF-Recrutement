document.addEventListener("DOMContentLoaded", () => {

  const currentUser = localStorage.getItem("currentUser");
  if(!currentUser){
    window.location.href = "login.html";
    return;
  }

  let comptes = JSON.parse(localStorage.getItem("comptes")) || {};
  let staffData = comptes[currentUser];

  // Vérifier que c'est FONDA ou STAFF
  if(!["FONDA","STAFF"].includes(staffData.role)){
    alert("Vous n'êtes pas autorisé !");
    window.location.href = "index.html";
    return;
  }

  const currentStaff = document.getElementById("currentStaff");
  currentStaff.textContent = `${currentUser} (${staffData.role}, ID: ${staffData.userID})`;

  const userSelect = document.getElementById("userSelect");
  const newRole = document.getElementById("newRole");
  const changeRoleBtn = document.getElementById("changeRoleBtn");
  const adminMessage = document.getElementById("adminMessage");

  // Remplir liste des utilisateurs
  Object.keys(comptes).forEach(username => {
    if(username !== currentUser){
      const option = document.createElement("option");
      option.value = username;
      option.textContent = `${username} (ID: ${comptes[username].userID}, rôle: ${comptes[username].role})`;
      userSelect.appendChild(option);
    }
  });

  // Changer rôle
  changeRoleBtn.addEventListener("click", () => {
    const selectedUser = userSelect.value;
    const selectedRole = newRole.value;

    if(selectedUser && selectedRole){
      comptes[selectedUser].role = selectedRole;
      localStorage.setItem("comptes", JSON.stringify(comptes));
      adminMessage.textContent = `Rôle de ${selectedUser} changé en ${selectedRole} !`;

      // Mise à jour liste
      userSelect.innerHTML = "";
      Object.keys(comptes).forEach(username => {
        if(username !== currentUser){
          const option = document.createElement("option");
          option.value = username;
          option.textContent = `${username} (ID: ${comptes[username].userID}, rôle: ${comptes[username].role})`;
          userSelect.appendChild(option);
        }
      });
    } else adminMessage.textContent = "Veuillez sélectionner un utilisateur et un rôle.";
  });
});