const root = document.documentElement;
const sidebar = document.querySelector("#sidebar");
const menuButton = document.querySelector("#menu-toggle");
const themeButton = document.querySelector("#theme-toggle");
const searchInput = document.querySelector("#gallery-search");
const mobileQuery = window.matchMedia("(max-width: 700px)");
const toast = document.querySelector("#toast");

function setMenuOpen(open) {
  root.dataset.menuOpen = String(open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "收起导航" : "展开导航");
}
menuButton.addEventListener("click", () => setMenuOpen(root.dataset.menuOpen !== "true"));
mobileQuery.addEventListener("change", event => setMenuOpen(!event.matches));

document.querySelectorAll(".nav-group").forEach(group => {
  group.addEventListener("click", () => {
    const expanded = group.getAttribute("aria-expanded") === "true";
    group.setAttribute("aria-expanded", String(!expanded));
    group.nextElementSibling.classList.toggle("expanded", !expanded);
  });
});

function showPage(hash) {
  const id = (hash || "#home").slice(1);
  const target = document.getElementById(id);
  if (!target) return;
  document.querySelectorAll(".home-page, .catalog-page").forEach(page => page.classList.remove("active"));
  const page = target.matches(".home-page, .catalog-page") ? target : target.closest(".home-page, .catalog-page");
  if (page) page.classList.add("active");
  document.querySelectorAll("[data-nav]").forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + id));
  if (mobileQuery.matches) setMenuOpen(false);
  if (page) window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll("[data-nav], .app-brand, .feature-card, .small-card, .text-link, .control-index a, .settings-link").forEach(link => {
  link.addEventListener("click", event => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      event.preventDefault();
      history.replaceState(null, "", href);
      showPage(href);
    }
  });
});
window.addEventListener("hashchange", () => showPage(location.hash));
showPage(location.hash || "#home");

document.querySelectorAll("[data-home-tab]").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("[data-home-tab]").forEach(item => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    document.querySelector("#recent-section").hidden = tab.dataset.homeTab !== "recent";
    document.querySelector("#favorites-section").hidden = tab.dataset.homeTab !== "favorites";
  });
});

function updateThemeButton() {
  const light = root.dataset.theme === "light";
  themeButton.textContent = light ? "☼" : "☾";
  themeButton.setAttribute("aria-label", light ? "切换到深色主题" : "切换到浅色主题");
}
themeButton.addEventListener("click", () => {
  if (root.dataset.theme === "light") delete root.dataset.theme;
  else root.dataset.theme = "light";
  updateThemeButton();
});

function applyAccent(input) {
  if (input) root.style.setProperty("--dx-accent", input.value);
}
document.querySelectorAll('input[type="color"]').forEach(input => input.addEventListener("input", () => applyAccent(input)));

function setWindowFocus(focused) { root.dataset.windowFocused = String(focused); }
window.addEventListener("focus", () => setWindowFocus(true));
window.addEventListener("blur", () => setWindowFocus(false));
document.addEventListener("visibilitychange", () => setWindowFocus(document.visibilityState === "visible" && document.hasFocus()));
setWindowFocus(document.visibilityState === "visible" && document.hasFocus());

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLocaleLowerCase();
  if (!query) {
    document.querySelectorAll(".nav-item, .nav-group").forEach(item => item.hidden = false);
    document.querySelectorAll(".nav-children").forEach(item => item.classList.toggle("expanded", item.previousElementSibling.getAttribute("aria-expanded") === "true"));
    return;
  }
  document.querySelectorAll(".nav-item, .nav-group").forEach(item => {
    item.hidden = !item.textContent.toLocaleLowerCase().includes(query);
  });
  document.querySelectorAll(".nav-children").forEach(group => {
    const matches = [...group.querySelectorAll(".nav-item")].some(item => !item.hidden);
    group.classList.toggle("expanded", matches);
    if (matches) group.previousElementSibling.hidden = false;
  });
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && mobileQuery.matches) setMenuOpen(false);
});

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}
document.querySelector("#dialog-demo")?.addEventListener("click", () => notify("这是一个 DesignX 提示示例。"));
document.querySelector("#nav-demo-toggle")?.addEventListener("click", () => setMenuOpen(root.dataset.menuOpen !== "true"));
updateThemeButton();
setMenuOpen(!mobileQuery.matches);


// Component family interactions
document.querySelectorAll('[data-dropdown]').forEach(trigger => {
  trigger.addEventListener('click', event => {
    event.stopPropagation();
    const id = trigger.dataset.dropdown + '-menu';
    const menu = document.getElementById(id);
    if (!menu) return;
    document.querySelectorAll('.dx-menu').forEach(item => { if (item !== menu) item.hidden = true; });
    menu.hidden = !menu.hidden;
  });
});
document.addEventListener('click', event => {
  if (!event.target.closest('.dx-menu-host, .dx-split')) {
    document.querySelectorAll('.dx-menu').forEach(menu => menu.hidden = true);
  }
});
document.querySelectorAll('.toggle-button').forEach(button => {
  button.addEventListener('click', () => {
    const pressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!pressed));
  });
});
document.querySelectorAll('[data-spin]').forEach(button => {
  button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('input');
    input.value = String(Number(input.value || 0) + Number(button.dataset.spin));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
});
const slider = document.querySelector('#sample-slider');
slider?.addEventListener('input', () => {
  const output = document.querySelector('#slider-value');
  if (output) output.value = slider.value;
});
const sampleDialog = document.querySelector('#sample-dialog');
document.querySelector('#open-dialog')?.addEventListener('click', () => sampleDialog?.showModal());
document.querySelector('#close-dialog')?.addEventListener('click', () => sampleDialog?.close());
document.querySelector('#confirm-dialog')?.addEventListener('click', () => {
  sampleDialog?.close();
  notify('已确认');
});
document.querySelectorAll('.dx-pivot button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.dx-pivot button').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    const content = document.querySelector('.dx-pivot-content');
    if (content) content.textContent = button.textContent + '内容区域';
  });
});
