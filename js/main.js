import { services } from "./data.js";
import "./cotizador.js";

function renderServices() {
  const container = document.querySelector("#services-grid");
  if (!container) return;

  const serviceLimit = Number.parseInt(container.dataset.serviceLimit, 10);
  const visibleServices =
    Number.isInteger(serviceLimit) && serviceLimit > 0
      ? services.slice(0, serviceLimit)
      : services;
  const showImages = container.dataset.showImages === "true";
  const cards = visibleServices.map((service, index) => {
    const article = document.createElement("article");
    article.className = "service-card";
    article.id = service.id;

    const hasVisual = showImages && Boolean(service.image);
    const content = document.createElement("div");
    content.className = "service-card-content";

    if (hasVisual) {
      const figure = document.createElement("figure");
      figure.className = "service-card-image";

      const image = document.createElement("img");
      image.src = service.image;
      image.alt = service.imageAlt;
      image.loading = "lazy";

      const caption = document.createElement("figcaption");
      caption.textContent = "Imagen referencial de la plantilla";

      figure.append(image, caption);
      article.append(figure);
      article.classList.add("service-card--visual");
    }

    const number = document.createElement("span");
    number.className = "service-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.name;

    const description = document.createElement("p");
    description.textContent = service.description;

    const details = document.createElement("ul");
    for (const detail of service.details) {
      const item = document.createElement("li");
      item.textContent = detail;
      details.append(item);
    }

    const link = document.createElement("a");
    link.href = `cotizacion.html?servicio=${encodeURIComponent(service.name)}`;
    link.innerHTML = 'Solicitar cotización <span aria-hidden="true">→</span>';

    const cardContent = hasVisual ? content : article;
    cardContent.append(number, title, description, details, link);
    if (hasVisual) article.append(content);
    return article;
  });

  container.replaceChildren(...cards);
}

function setupMobileMenu() {
  const toggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#primary-menu");
  const servicesToggle = document.querySelector("#services-menu-toggle");
  const servicesSubmenu = document.querySelector("#services-submenu");
  const servicesDropdown = servicesToggle
    ? servicesToggle.closest(".nav-dropdown")
    : null;
  if (!toggle || !menu || !servicesToggle || !servicesSubmenu || !servicesDropdown)
    return;

  const closeServicesSubmenu = () => {
    servicesToggle.setAttribute("aria-expanded", "false");
    servicesSubmenu.hidden = true;
  };

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
    closeServicesSubmenu();
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("is-open", !isOpen);
  });

  servicesToggle.addEventListener("click", () => {
    const isOpen = servicesToggle.getAttribute("aria-expanded") === "true";
    servicesToggle.setAttribute("aria-expanded", String(!isOpen));
    servicesSubmenu.hidden = isOpen;
  });

  menu
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    if (!servicesSubmenu.hidden) {
      closeServicesSubmenu();
      servicesToggle.focus();
      return;
    }

    if (toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!servicesDropdown.contains(event.target)) closeServicesSubmenu();
  });

  window.addEventListener("resize", () => {
    closeServicesSubmenu();
    if (window.matchMedia("(min-width: 800px)").matches) closeMenu();
  });
}

function setupYear() {
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function setupProjectFilters() {
  const buttons = [...document.querySelectorAll("[data-project-filter]")];
  const items = [...document.querySelectorAll("[data-project-category]")];
  if (!buttons.length || !items.length) return;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const filter = button.dataset.projectFilter;
      for (const option of buttons) {
        const active = option === button;
        option.classList.toggle("is-active", active);
        option.setAttribute("aria-pressed", String(active));
      }
      for (const item of items) {
        const categories = item.dataset.projectCategory.split(" ");
        item.hidden = filter !== "todos" && !categories.includes(filter);
      }
    });
  }
}

renderServices();
setupMobileMenu();
setupYear();
setupProjectFilters();
