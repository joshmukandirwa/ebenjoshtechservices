// EbenJosh Tech & Services — carrieres.js (comportement spécifique à la page Carrières)
// Le thème, le burger et la navigation active sont déjà gérés par theme.js.

(function () {
  // ============================================================
  // ⚠️ IDENTIFIANTS EMAILJS À COMPLÉTER
  // Remplace les 3 valeurs ci-dessous par celles de ton compte
  // EmailJS (Email Services / Email Templates / Account > API Keys).
  // Mêmes identifiants que contact.js si tu utilises le même compte.
  // ============================================================
  const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
  const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
  const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

  if (window.emailjs) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  document.addEventListener("DOMContentLoaded", () => {
    // ---- pré-sélection du poste depuis les boutons "Postuler" ----
    document.querySelectorAll("[data-job]").forEach((link) => {
      link.addEventListener("click", () => {
        const select = document.getElementById("poste");
        if (select) select.value = link.dataset.job;
      });
    });

    // ---- formulaire de candidature (envoi réel via EmailJS) ----
    const form = document.getElementById("applyForm");
    const submitBtn = document.getElementById("applyBtn");
    const msg = document.getElementById("applyMsg");

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
          msg.style.display = "block";
          msg.textContent = "Merci de remplir les champs obligatoires.";
          msg.className = "err";
          return;
        }

        if (!window.emailjs || EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
          msg.style.display = "block";
          msg.textContent = "La connexion n'est pas encore activée. Contactez-nous directement sur WhastApp en attendant.";
          msg.className = "err";
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Envoi en cours…";

        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
          .then(() => {
            msg.style.display = "block";
            msg.textContent = "Merci ! Votre candidature a bien été envoyée, nous revenons vers vous rapidement.";
            msg.className = "ok";
            form.reset();
          })
          .catch(() => {
            msg.style.display = "block";
            msg.textContent = "Une erreur est survenue. Merci de réessayer ou de nous contacter par WhatsApp.";
            msg.className = "err";
          })
          .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = "Envoyer ma candidature";
          });
      });
    }
  });
})();
