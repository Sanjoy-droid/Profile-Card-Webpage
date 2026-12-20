const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const dark = theme === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#111722" : "#f5f3ee";
}

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("profile-theme") || "light";
} catch {
  // Theme switching still works when browser storage is unavailable.
}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("profile-theme", theme);
  } catch {
    // Browser storage is optional.
  }
});
