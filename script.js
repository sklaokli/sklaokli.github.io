const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const icon = document.getElementById("theme-icon");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function syncIcon(theme) {
  if (!icon) return;
  icon.textContent = theme === "dark" ? "☀" : "☾";
}

syncIcon(root.getAttribute("data-theme") || "dark");

if (toggle) {
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncIcon(next);
  });
}
