const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const light = theme === "light";
  root.dataset.theme = light ? "light" : "dark";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  document.querySelector('meta[name="theme-color"]').content = light ? "#f3f1e9" : "#141414";
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("portfolio-theme-v3") || "dark";
} catch {
  // Theme switching works even when storage is unavailable.
}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(theme);
  try {
    localStorage.setItem("portfolio-theme-v3", theme);
  } catch {
    // Storage is optional.
  }
});

const copyButton = document.getElementById("copy-email");
const emailLink = document.getElementById("contact-email");
const copyStatus = document.getElementById("copy-status");

function copyWithSelection(text) {
  const field = document.createElement("textarea");
  const previousFocus = document.activeElement;
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus();
  }
}

let copyStatusTimer;
copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  const email = emailLink.getAttribute("href").slice("mailto:".length);
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
      copied = true;
    }
  } catch {
    // Try the selection-based fallback if clipboard access is denied.
  }
  if (!copied) {
    try {
      copied = copyWithSelection(email);
    } catch {
      copied = false;
    }
  }
  clearTimeout(copyStatusTimer);
  copyStatus.textContent = copied ? "Email copied to clipboard." : `Couldn’t copy. Email: ${email}`;
  copyStatusTimer = setTimeout(() => {
    copyStatus.textContent = "";
  }, copied ? 2500 : 6000);
});
