// EbenJosh Tech & Services — contact.js (script autonome de la page Contact)

(function () {
  // ============================================================
  // ⚠️ IDENTIFIANTS EMAILJS À COMPLÉTER
  // Remplace les 3 valeurs ci-dessous par celles de ton compte
  // EmailJS (Email Services / Email Templates / Account > API Keys).
  // ============================================================
  const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
  const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
  const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

  if (window.emailjs) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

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

    // ---- formulaire de contact (envoi réel via EmailJS) ----
    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const msg = document.getElementById("formMsg");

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
          msg.textContent = "La connexion n'est pas encore activée. Contactez-nous directement sur WhastApp pour suivre votre projet.";
          msg.className = "err";
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Envoi en cours…";

        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
          .then(() => {
            msg.style.display = "block";
            msg.textContent = "Merci ! Votre demande a bien été envoyée, nous revenons vers vous rapidement.";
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
            submitBtn.textContent = "Envoyer la demande";
          });
      });
    }
  });
})();
