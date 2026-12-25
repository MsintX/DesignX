const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");
const accentPicker = document.querySelector("#accent");
const menuButton = document.querySelector("#menu-toggle");
const menuBackdrop = document.querySelector("#menu-backdrop");
const mobileQuery = window.matchMedia("(max-width: 620px)");

function setMenuOpen(isOpen) {
  root.dataset.menuOpen = String(isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "关闭导航菜单" : "打开导航菜单");
  menuBackdrop.hidden = !isOpen || !mobileQuery.matches;
}

menuButton.addEventListener("click", () => {
  setMenuOpen(root.dataset.menuOpen !== "true");
});
menuBackdrop.addEventListener("click", () => setMenuOpen(false));
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((link) => link.classList.remove("active"));
    item.classList.add("active");
    if (mobileQuery.matches) setMenuOpen(false);
  });
});
mobileQuery.addEventListener("change", (event) => setMenuOpen(!event.matches));

function updateThemeButton() {
  const isDark = root.dataset.theme !== "light";
  themeButton.textContent = isDark ? "☾" : "☼";
  themeButton.setAttribute("aria-label", isDark ? "切换到浅色主题" : "切换到深色主题");
}

themeButton.addEventListener("click", () => {
  if (root.dataset.theme === "light") {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = "light";
  }
  updateThemeButton();
});

accentPicker.addEventListener("input", (event) => {
  root.style.setProperty("--dx-accent", event.target.value);
});

// The browser window's inactive state disables Acrylic while preserving layout and content.
function setWindowFocus(isFocused) {
  root.dataset.windowFocused = String(isFocused);
}

window.addEventListener("focus", () => setWindowFocus(true));
window.addEventListener("blur", () => setWindowFocus(false));
document.addEventListener("visibilitychange", () => {
  setWindowFocus(document.visibilityState === "visible" && document.hasFocus());
});

setWindowFocus(document.visibilityState === "visible" && document.hasFocus());
setMenuOpen(!mobileQuery.matches);
updateThemeButton();
