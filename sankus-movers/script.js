const WHATSAPP_NUMBER = "254798551726";
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a") && window.matchMedia("(max-width: 860px)").matches) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    siteNav.classList.remove("is-open");
  }
});

document.querySelector("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const message = [
    "Hello Sankus Movers Limited, I'd like to request a moving quote.",
    `Name: ${formData.get("name")}`,
    `Phone: ${formData.get("phone")}`,
    `Moving from: ${formData.get("from")}`,
    `Moving to: ${formData.get("to")}`,
    formData.get("date") ? `Preferred date: ${formData.get("date")}` : "",
    `Move type: ${formData.get("type")}`,
    formData.get("message") ? `Additional details: ${formData.get("message")}` : "",
  ].filter(Boolean).join("\n");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.location.assign(whatsappUrl);
});

document.querySelector("#year").textContent = new Date().getFullYear();
