"use strict";

const nameInput = document.querySelector("#brand-name");
const taglineInput = document.querySelector("#brand-tagline");
const previewName = document.querySelector("#preview-name");
const previewTagline = document.querySelector("#preview-tagline");
const previewBrand = document.querySelector("#preview-brand");
const previewSymbol = document.querySelector("#preview-symbol");
const customColor = document.querySelector("#custom-color");
const toast = document.querySelector("#toast");

const symbols = {
  spark: '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 5 38.8 24.7 59 32l-20.2 7.3L32 59l-6.8-19.7L5 32l20.2-7.3L32 5Z" fill="currentColor"/><circle cx="32" cy="32" r="7" fill="#171419"/></svg>',
  sun: '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="12" stroke="currentColor" stroke-width="4"/><path d="M32 5v9m0 36v9M5 32h9m36 0h9M13 13l7 7m24 24 7 7m0-38-7 7m-24 24-7 7" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
  orbit: '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><ellipse cx="32" cy="32" rx="25" ry="11" stroke="currentColor" stroke-width="3" transform="rotate(-35 32 32)"/><circle cx="32" cy="32" r="7" fill="currentColor"/><circle cx="51" cy="18" r="4" fill="currentColor"/></svg>',
  diamond: '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="m32 5 26 27-26 27L6 32 32 5Z" stroke="currentColor" stroke-width="4"/><path d="m32 18 14 14-14 14-14-14 14-14Z" fill="currentColor"/></svg>'
};

const palette = {
  creative: "#c5f36c",
  formal: "#f0a7d8",
  tech: "#8f9cff"
};
let toastTimer;

function updatePreview() {
  previewName.textContent = nameInput.value.trim() || "Tu marca";
  previewTagline.textContent = taglineInput.value.trim() || "Tu frase de marca";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () {
    toast.classList.remove("is-visible");
  }, 2800);
}

nameInput.addEventListener("input", updatePreview);
taglineInput.addEventListener("input", updatePreview);

document.querySelectorAll(".style-option").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".style-option").forEach(function (option) {
      const selected = option === button;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    const style = button.dataset.style;
    previewBrand.dataset.style = style;
    setColor(palette[style]);
  });
});

document.querySelectorAll(".symbol-option").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".symbol-option").forEach(function (option) {
      const selected = option === button;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    previewSymbol.innerHTML = symbols[button.dataset.symbol];
  });
});

function setColor(color) {
  previewBrand.style.setProperty("--brand-color", color);
  customColor.value = color;
  document.querySelectorAll(".color-option").forEach(function (button) {
    const selected = button.dataset.color.toLowerCase() === color.toLowerCase();
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

document.querySelectorAll(".color-option").forEach(function (button) {
  button.addEventListener("click", function () {
    setColor(button.dataset.color);
  });
});

customColor.addEventListener("input", function () {
  setColor(customColor.value);
});

document.querySelector("#generate-logo").addEventListener("click", function () {
  if (!nameInput.value.trim()) {
    nameInput.focus();
    showToast("Escribe el nombre de tu marca para crear tu propuesta.");
    return;
  }
  showToast("¡Tu propuesta está lista! Personalízala a tu gusto.");
});

document.querySelector("#download-logo").addEventListener("click", function () {
  const name = nameInput.value.trim() || "Tu marca";
  const tagline = taglineInput.value.trim();
  const color = previewBrand.style.getPropertyValue("--brand-color").trim() || palette.creative;
  const symbol = symbols[document.querySelector(".symbol-option.is-selected").dataset.symbol];
  const cleanSymbol = symbol.replace(' aria-hidden="true"', "");
  const escapedName = escapeXml(name);
  const escapedTagline = escapeXml(tagline);
  const taglineElement = escapedTagline
    ? '<text x="200" y="214" text-anchor="middle" fill="#99969f" font-family="Arial, sans-serif" font-size="12" letter-spacing="2">' + escapedTagline + "</text>"
    : "";
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280"><rect width="400" height="280" rx="12" fill="#201f24"/><g color="' + color + '" transform="translate(176 38) scale(.75)">' + cleanSymbol + "</g>" +
    '<text x="200" y="172" text-anchor="middle" fill="#f2f0eb" font-family="Arial, sans-serif" font-size="29" font-weight="600">' + escapedName + "</text>" + taglineElement + "</svg>";
  const file = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = (name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "mi-marca") + "-logo.svg";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("¡Logo descargado! Ya puedes usarlo donde quieras.");
});

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, function (character) {
    return { "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[character];
  });
}