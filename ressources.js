// EbenJosh Tech & Services — ressources.js (comportement spécifique à la page Ressources)
// Le thème, le burger et la navigation active sont déjà gérés par theme.js.

document.addEventListener("DOMContentLoaded", () => {
  // ---- accordéon FAQ ----
  document.querySelectorAll("[data-faq]").forEach((btn) => {
    const answer = btn.nextElementSibling;

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // referme les autres questions ouvertes
      document.querySelectorAll("[data-faq]").forEach((other) => {
        if (other !== btn) {
          other.setAttribute("aria-expanded", "false");
          other.nextElementSibling.style.maxHeight = null;
        }
      });

      btn.setAttribute("aria-expanded", String(!isOpen));
      answer.style.maxHeight = isOpen ? null : answer.scrollHeight + "px";
    });
  });
});
