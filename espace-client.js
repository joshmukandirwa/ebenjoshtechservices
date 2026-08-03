// EbenJosh Tech & Services — espace-client.js (comportement spécifique à la page Espace client)
// Le thème, le burger et la navigation active sont déjà gérés par theme.js.

document.addEventListener("DOMContentLoaded", () => {
  // ---- formulaire de connexion (aperçu visuel, sans backend pour l'instant) ----
  const form = document.getElementById("clientForm");
  const msg = document.getElementById("accessMsg");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        msg.textContent = "Merci de remplir les champs obligatoires.";
        msg.className = "err";
        return;
      }

      msg.textContent = "L'espace client est en cours de mise en place — nos équipes vous transmettront vos accès prochainement.";
      msg.className = "ok";
    });
  }

  // ---- démonstration du tableau de bord ----
  const demoBtn = document.getElementById("demoBtn");
  const demoDashboard = document.getElementById("demoDashboard");

  if (demoBtn && demoDashboard) {
    demoBtn.addEventListener("click", () => {
      const open = demoDashboard.classList.toggle("open");
      demoBtn.textContent = open ? "Masquer la démonstration" : "Voir une démonstration";
      if (open) demoDashboard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
});
