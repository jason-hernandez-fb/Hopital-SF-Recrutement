const form = document.getElementById('candidatureForm');
const confirmation = document.getElementById('confirmation');

if (form) {
  const currentUser = localStorage.getItem("currentUser");
  let comptes = JSON.parse(localStorage.getItem("comptes")) || {};
  let userData = comptes[currentUser];

  const roleDisplayForm = document.getElementById("roleDisplayForm");
  if(roleDisplayForm) roleDisplayForm.textContent = `${userData.role} (ID: ${userData.userID})`;

  form.addEventListener('submit', function(e){
    e.preventDefault();

    const nom = form.nom.value;
    const prenom = form.prenom.value;
    const nomRP = form.nomRP.value;
    const ville = form.ville.value;
    const pointure = form.pointure.value;
    const veste = form.veste.value;
    const motivation = form.motivation.value;

    confirmation.textContent = `Merci ${prenom} (${nom}), votre candidature RP pour ${nomRP} à ${ville} (Pointure: ${pointure}, Veste: ${veste}) a été envoyée aux administrateurs.`;

    form.reset();
  });
}