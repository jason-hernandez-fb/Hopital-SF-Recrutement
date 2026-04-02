<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Changer de rôle</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container">
  <h1>Changer de rôle</h1>
  <p>Votre rôle actuel : <span id="roleDisplayForm"></span></p>

  <input type="text" id="roleCode" placeholder="Entrez le code de rôle">
  <button id="roleSubmit">Valider</button>
</div>

<script src="roleDisplay.js"></script>
<script>
const currentUser = localStorage.getItem("currentUser");
const comptes = JSON.parse(localStorage.getItem("comptes")) || {};
const userData = comptes[currentUser];

const codesRoles = {
  "FONDA123": "FONDA",
  "STAFF456": "STAFF",
  "CODE789": "MEMBRE"
};

document.getElementById("roleSubmit").addEventListener("click", () => {
  const code = document.getElementById("roleCode").value.trim();
  if(codesRoles[code]){
    userData.role = codesRoles[code];
    comptes[currentUser] = userData;
    localStorage.setItem("comptes", JSON.stringify(comptes));

    // Mise à jour du rôle sur la page
    document.getElementById("roleDisplayForm").textContent = `${userData.role} (ID: ${userData.userID})`;

    alert(`Rôle changé en ${userData.role}`);
    document.getElementById("roleCode").value = "";
  } else alert("Code invalide !");
});
</script>
</body>
</html>