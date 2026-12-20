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
