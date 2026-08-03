// EbenJosh Tech & Services — script partagé (toutes les pages)

(function () {
  // ---- thème clair / sombre (disjoncteur) ----
  const root = document.documentElement;
  const STORAGE_KEY = "ebenjosh-theme";

  function getStoredTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeTheme(v) {
    try { localStorage.setItem(STORAGE_KEY, v); } catch (e) {}
  }

  const preferred = getStoredTheme() ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", preferred);

  function applyTheme(next, breakerEl) {
    if (breakerEl) {
      breakerEl.classList.add("flip");
      setTimeout(() => breakerEl.classList.remove("flip"), 420);
    }
    root.setAttribute("data-theme", next);
    storeTheme(next);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-breaker]").forEach((btn) => {
      btn.setAttribute("aria-pressed", root.getAttribute("data-theme") === "dark");
      btn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next, btn);
        btn.setAttribute("aria-pressed", next === "dark");
      });
    });

    // ---- menu mobile ----
    document.querySelectorAll("[data-burger]").forEach((burger) => {
      burger.addEventListener("click", () => {
        const nav = document.querySelector(".links");
        if (!nav) return;
        const open = nav.classList.toggle("open");
        burger.setAttribute("aria-expanded", open);
      });
    });

    // ferme le menu mobile après un clic sur un lien
    document.querySelectorAll(".links a").forEach((a) => {
      a.addEventListener("click", () => {
        document.querySelector(".links")?.classList.remove("open");
      });
    });

    // ---- marque le lien de nav actif ----
    const here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav.links a").forEach((a) => {
      const href = a.getAttribute("href").split("#")[0];
      if (href === here) a.classList.add("active");
    });

    // ---- révélation au scroll ----
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (revealEls.length) {
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15 });
        revealEls.forEach((el) => io.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add("in"));
      }
    }

    // ---- formulaire "Demande rapide" (démo front-end, sans backend) ----
    const inquiryForm = document.getElementById("inquiryForm");
    if (inquiryForm) {
      inquiryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = document.getElementById("formMsg");
        if (!inquiryForm.checkValidity()) {
          msg.textContent = "Merci de remplir les champs obligatoires.";
          msg.className = "err";
          return;
        }
        msg.textContent = "Merci ! Votre demande a bien été reçue, nous revenons vers vous rapidement.";
        msg.className = "ok";
        inquiryForm.reset();
      });
    }
  });
})();
