/* Menu responsivo acessível do EcoVerde */
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");

  if (!toggle || !links) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
    const symbol = toggle.querySelector(".menu-toggle__symbol");
    if (symbol) symbol.textContent = "+";
  };

  const openMenu = () => {
    toggle.setAttribute("aria-expanded", "true");
    links.classList.add("is-open");
    const symbol = toggle.querySelector(".menu-toggle__symbol");
    if (symbol) symbol.textContent = "−";
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-nav")) closeMenu();
  });

  const desktop = window.matchMedia("(min-width: 761px)");
  desktop.addEventListener?.("change", closeMenu);
})();
