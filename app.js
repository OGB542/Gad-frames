const BUSINESS_WHATSAPP = "233595709691";

const intro = document.querySelector(".intro");
const skipIntro = document.querySelector(".skip-intro");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  link.href = `https://wa.me/${BUSINESS_WHATSAPP}`;
});

const requestedProduct = new URLSearchParams(window.location.search).get("product");
const productSelect = document.querySelector("#order-product");
if (requestedProduct && productSelect) {
  const option = [...productSelect.options].find((item) => item.text === requestedProduct);
  if (option) productSelect.value = option.value;
}

if (intro) {
  const introSeen = sessionStorage.getItem("gad-frames-intro-seen");
  if (introSeen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    intro.classList.add("animation-skipped");
  }
  sessionStorage.setItem("gad-frames-intro-seen", "true");
  skipIntro?.addEventListener("click", () => intro.classList.add("animation-skipped"));
}

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  primaryNav?.classList.toggle("is-open", !expanded);
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

document.querySelectorAll(".enquiry-form").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const message = [...formData.entries()]
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n");
    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Opening WhatsApp with your enquiry. Review it there and press Send.";
    const whatsappUrl = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  });
});