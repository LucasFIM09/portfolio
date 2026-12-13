const header = document.querySelector("#site-header");
const navToggle = document.querySelector("#nav-toggle");
const navLinks = document.querySelector("#nav-links");
const yearElement = document.querySelector("#year");
const copyButton = document.querySelector("#copy-email");

/* menu mobile ----------------------------------------------------------- */

function setMenu(open) {
  header.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

navToggle.addEventListener("click", () => {
  setMenu(!header.classList.contains("nav-open"));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("nav-open")) {
    setMenu(false);
    navToggle.focus();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (header.classList.contains("nav-open") && !header.contains(event.target)) {
    setMenu(false);
  }
});

/* ano no rodape --------------------------------------------------------- */

yearElement.textContent = String(new Date().getFullYear());

/* animacao de entrada --------------------------------------------------- */

const revealItems = document.querySelectorAll("[data-reveal]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!("IntersectionObserver" in window) || reducedMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  revealItems.forEach((item) => observer.observe(item));
}

/* copiar e-mail --------------------------------------------------------- */

if (copyButton) {
  const originalLabel = copyButton.textContent.trim();
  let resetTimer;

  const showFeedback = (message) => {
    copyButton.textContent = message;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyButton.textContent = originalLabel;
    }, 2000);
  };

  copyButton.addEventListener("click", async () => {
    const email = copyButton.dataset.email;

    try {
      await navigator.clipboard.writeText(email);
      showFeedback("copiado!");
      return;
    } catch {
      /* clipboard indisponivel: tenta o fallback classico */
    }

    const helper = document.createElement("input");
    helper.value = email;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();

    try {
      document.execCommand("copy");
      showFeedback("copiado!");
    } catch {
      window.location.href = `mailto:${email}`;
    } finally {
      helper.remove();
    }
  });
}
