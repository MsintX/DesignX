const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");
const accentPicker = document.querySelector("#accent");

themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  if (nextTheme === "dark") {
    root.dataset.theme = "dark";
    themeButton.textContent = "☾";
  } else {
    delete root.dataset.theme;
    themeButton.textContent = "☼";
  }
});

accentPicker.addEventListener("input", (event) => {
  root.style.setProperty("--dx-accent", event.target.value);
});
