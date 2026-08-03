// EbenJosh Tech & Services — realisations.js (comportement spécifique à la page Réalisations)
// Le thème, le burger et la navigation active sont déjà gérés par theme.js.

document.addEventListener("DOMContentLoaded", () => {
  // ---- filtres par domaine ----
  const tabs = document.querySelectorAll(".filter-tab");
  const cards = document.querySelectorAll(".project-grid [data-cat]");

  if (tabs.length && cards.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const filter = tab.dataset.filter;
        cards.forEach((card) => {
          card.style.display = (filter === "tous" || card.dataset.cat === filter) ? "" : "none";
        });
      });
    });
  }
});
