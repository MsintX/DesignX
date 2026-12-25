const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");
const accentPicker = document.querySelector("#accent");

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
updateThemeButton();
