const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function syncLabel(theme) {
  if (!toggle) return;
  toggle.textContent = theme === "dark" ? "mocha" : "latte";
}

syncLabel(root.getAttribute("data-theme") || "dark");

if (toggle) {
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncLabel(next);
  });
}
