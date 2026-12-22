
const CONTACT_EMAIL = "radael878@gmail.com";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = [...document.querySelectorAll(".main-nav a")];

function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (!visible) return;
    navLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${visible.target.id}`));
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 }
);
sections.forEach((sec) => sectionObserver.observe(sec));

const filterButtons = [...document.querySelectorAll(".filter-button")];
const skillCards = [...document.querySelectorAll(".skill-card")];
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    skillCards.forEach((card) => {
      card.classList.toggle("hidden", button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter);
    });
  });
});

const demoItems = [
  { name: "Landing Servicios SEO", department: "Web", priority: "Publicado", url: "https://radael878-dev.github.io/landing-seo/" },
  { name: "API REST CRUD + IA", department: "APIs", priority: "Prototipo", url: "https://github.com/radael878-dev" },
  { name: "Prototipo Tower Defense 2D", department: "Juegos", priority: "Prototipo", url: "https://github.com/radael878-dev" },
  { name: "Entorno Pruebas Kali Linux", department: "Operaciones", priority: "Publicado", url: "https://github.com/radael878-dev" },
];

const demoSearch = document.getElementById("demo-search");
const demoDepartment = document.getElementById("demo-department");
const priorityButtons = [...document.querySelectorAll(".priority-button")];
const demoList = document.getElementById("demo-list");
const demoResults = document.getElementById("demo-results");
let activePriority = "all";

function renderDemo() {
  const q = demoSearch.value.trim().toLowerCase();
  const dept = demoDepartment.value;
  const items = demoItems.filter((item) =>
    item.name.toLowerCase().includes(q) &&
    (dept === "all" || item.department === dept) &&
    (activePriority === "all" || item.priority === activePriority)
  );
  demoList.innerHTML = items.map(
    (item) => `<li><a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name} · ${item.department}</a><span>${item.priority}</span></li>`
  ).join("");
  demoResults.textContent = `${items.length} resultado${items.length === 1 ? "" : "s"}.`;
}

demoSearch.addEventListener("input", renderDemo);
demoDepartment.addEventListener("change", renderDemo);
priorityButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    priorityButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activePriority = btn.dataset.priority;
    renderDemo();
  });
});
renderDemo();

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`Contacto desde portfolio — ${data.get("name").trim()}`);
  const body = encodeURIComponent(`${data.get("message").trim()}\n\nNombre: ${data.get("name").trim()}\nEmail: ${data.get("email").trim()}`);
  formStatus.textContent = "Abriendo tu gestor de correo...";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

document.getElementById("current-year").textContent = new Date().getFullYear();
