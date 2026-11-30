const MOVING_WHATSAPP_NUMBER = "254798551726";
const CLEANING_WHATSAPP_NUMBER = "254711224477";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a") && window.matchMedia("(max-width: 680px)").matches) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    siteNav.classList.remove("is-open");
  }
});

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const serviceSelect = document.querySelector("#service-type");
    const serviceOption = Array.from(serviceSelect.options).find((option) => option.value === link.dataset.service);
    if (serviceOption) {
      serviceSelect.value = serviceOption.value;
      updateRequestFields();
    }
  });
});

function updateRequestFields() {
  const service = document.querySelector("#service-type").value;
  const needsMovingDetails = service.startsWith("Moving:") || service === "Move + clean package";
  const areaInput = document.querySelector("#customer-area");

  document.querySelector("#cleaning-area-row").hidden = needsMovingDetails;
  areaInput.required = !needsMovingDetails;
  ["moving-from-row", "moving-to-row"].forEach((id) => {
    document.querySelector(`#${id}`).hidden = !needsMovingDetails;
  });
  ["moving-from", "moving-to"].forEach((id) => {
    document.querySelector(`#${id}`).required = needsMovingDetails;
  });
  ["space-size-row", "clean-frequency-row"].forEach((id) => {
    document.querySelector(`#${id}`).hidden = needsMovingDetails;
  });
}

document.querySelector("#service-type").addEventListener("change", updateRequestFields);
updateRequestFields();

document.querySelector("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const service = formData.get("service");
  const isMovingRequest = service.startsWith("Moving:") || service === "Move + clean package" || service === "Something else";
  const details = [
    `Hello Sankus, I'd like to request a ${service === "Move + clean package" ? "moving and cleaning package" : "quote"}.`,
    `Name: ${formData.get("name")}`,
    `Service: ${service}`,
    formData.get("moving-from") ? `Moving from: ${formData.get("moving-from")}` : "",
    formData.get("moving-to") ? `Moving to: ${formData.get("moving-to")}` : "",
    formData.get("area") ? `Area: ${formData.get("area")}` : "",
    formData.get("size") ? `Space size: ${formData.get("size")}` : "",
    formData.get("frequency") ? `How often: ${formData.get("frequency")}` : "",
    formData.get("details") ? `Details: ${formData.get("details")}` : "",
  ].filter(Boolean);
  const whatsappNumber = isMovingRequest ? MOVING_WHATSAPP_NUMBER : CLEANING_WHATSAPP_NUMBER;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details.join("\n"))}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();
