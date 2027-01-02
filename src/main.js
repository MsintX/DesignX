const navItems = [
  ['home', 'Home', 'Home'],
  ['basic', 'Basic input', 'Tiles'],
  ['text', 'Text', 'Document'],
  ['status', 'Status & info', 'Info'],
  ['nav', 'Navigation', 'Layout'],
  ['view', 'View', 'View'],
  ['icons', 'Icons', 'Photo'],
  ['dialog', 'Dialogs', 'Message'],
  ['settings', 'Settings', 'Setting']
];

let currentPage = 'home';
const theme = 'light';
let savedSettings = {};
try { savedSettings = JSON.parse(localStorage.getItem('designx.settings') || '{}') || {}; } catch { savedSettings = {}; }
let themeColor = /^#[0-9a-f]{6}$/i.test(savedSettings.themeColor || '') ? savedSettings.themeColor : '#0078D4';
let language = savedSettings.language === 'en-US' ? 'en-US' : 'zh-CN';
let micaEnabled = savedSettings.micaEnabled !== false;

const app = document.querySelector('#app');
function isNarrowLayout() {
  return window.innerWidth < 640;
}
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function saveSettings() {
  try {
    localStorage.setItem('designx.settings', JSON.stringify({ themeColor, language, micaEnabled }));
  } catch {}
}
function applyMica() {
  document.documentElement.dataset.mica = String(micaEnabled);
}
function navLabel(item) {
  const labels = language === 'en-US'
    ? { home: 'Home', basic: 'Basic input', text: 'Text', status: 'Status & info', nav: 'Navigation', view: 'View', icons: 'Icons', dialog: 'Dialogs', settings: 'Settings' }
    : { home: '主页', basic: '基本输入', text: '文本', status: '状态与信息', nav: '导航', view: '视图', icons: '图标', dialog: '对话框', settings: '设置' };
  return labels[item[0]] || item[1];
}
function updateNavigationLabels() {
  document.querySelectorAll('.gallery-nav__item[data-page]').forEach(button => {
    const item = navItems.find(entry => entry[0] === button.dataset.page);
    if (!item) return;
    const label = navLabel(item);
    button.setAttribute('aria-label', label);
    const text = button.querySelector('.gallery-nav__item-text');
    if (text) text.textContent = label;
  });
  const menuText = document.querySelector('.gallery-nav__menu-text');
  if (menuText) menuText.textContent = language === 'en-US' ? 'Start' : '开始';
  const menuButton = document.querySelector('.gallery-nav__menu-btn');
  if (menuButton) menuButton.setAttribute('aria-label', language === 'en-US' ? 'Start' : '开始');
}

function shell() {
  app.innerHTML =
    '<div class="gallery-window">' +
      '<div class="gallery-window__main">' +
        '<div class="gallery-nav__scrim" data-nav-scrim hidden></div>' +
        '<nav class="gallery-nav" data-collapsed="false" data-narrow="' + (window.innerWidth < 640) + '" data-open="false">' +
          '<button type="button" class="gallery-nav__menu-btn" data-nav-toggle aria-label="' + (language === 'en-US' ? 'Start' : '开始') + '"><span class="gallery-nav__menu-icon"><img src="' + iconUrl('Menu') + '" alt="" draggable="false"></span><span class="gallery-nav__menu-text">' + (language === 'en-US' ? 'Start' : '开始') + '</span></button>' +
          '<div class="gallery-nav__indicator"></div>' +
          '<div class="dx-nav-top">' + navItems.slice(0, 8).map(item => navButton(item)).join('') + '</div>' +
          '<div class="gallery-nav__stretch"></div><div class="gallery-nav__separator"></div>' +
          '<div class="dx-nav-bottom">' + navButton(navItems[8]) + '</div>' +
        '</nav>' +
        '<main class="gallery-window__stack"><div class="gallery-window__page" id="page-content"></div></main>' +
      '</div>' +
    '</div>';
  document.documentElement.dataset.narrowWindow = isNarrowLayout() ? 'true' : 'false';
  applyMica();
  renderCurrentPage();
}

function navButton(item) {
  const label = navLabel(item);
  return '<button type="button" class="gallery-nav__item" data-page="' + item[0] + '" data-selected="' + (item[0] === currentPage) + '" aria-label="' + label + '">' +
    '<span class="gallery-nav__item-icon"><img src="' + iconUrl(item[2]) + '" alt="" draggable="false"></span><span class="gallery-nav__item-text">' + label + '</span></button>';
}

function positionNavIndicator() {
  const nav = document.querySelector('.gallery-nav');
  const indicator = nav?.querySelector('.gallery-nav__indicator');
  const selected = nav?.querySelector('.gallery-nav__item[data-selected="true"]');
  if (!nav || !indicator || !selected) return;

  const navRect = nav.getBoundingClientRect();
  const itemRect = selected.getBoundingClientRect();
  const top = itemRect.top - navRect.top + nav.scrollTop + (itemRect.height - 16) / 2;
  indicator.style.transform = 'translateY(' + top + 'px)';
}

function renderCurrentPage() {
  const target = document.querySelector('#page-content');
  if (!target) return;
  target.classList.remove('gallery-page-enter');
  target.innerHTML = renderPage(currentPage, theme, themeColor, language, micaEnabled);
  window.MsintXUI?.Initialize(target);
  const pageTitle = target.querySelector('.g-page__title');
  if (pageTitle) {
    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'gallery-nav__fab';
    menuButton.dataset.navToggle = '';
    menuButton.setAttribute('aria-label', language === 'en-US' ? 'Open navigation menu' : '打开导航菜单');
    menuButton.setAttribute('aria-expanded', document.querySelector('.gallery-nav')?.dataset.open === 'true' ? 'true' : 'false');
    const menuIcon = document.createElement('img');
    menuIcon.src = iconUrl('Menu');
    menuIcon.alt = '';
    menuIcon.draggable = false;
    menuButton.append(menuIcon);
    pageTitle.prepend(menuButton);
  }
  void target.offsetWidth;
  target.classList.add('gallery-page-enter');
  document.querySelectorAll('[data-page]').forEach(el => el.dataset.selected = String(el.dataset.page === currentPage));
  updateNavigationLabels();
  document.querySelectorAll('[data-nav-toggle]').forEach(button => button.setAttribute('aria-expanded', document.querySelector('.gallery-nav')?.dataset.open === 'true' ? 'true' : 'false'));
  positionNavIndicator();
  if (currentPage === 'icons') filterIcons('');
}

function closeMobileNavigationAfterTransition() {
  const nav = document.querySelector('.gallery-nav');
  if (!nav || nav.dataset.narrow !== 'true') return;
  const scrim = document.querySelector('[data-nav-scrim]');
  const page = document.querySelector('#page-content .gallery-page-enter');
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    nav.dataset.open = 'false';
    if (scrim) scrim.hidden = true;
    document.querySelectorAll('[data-nav-toggle]').forEach(button => button.setAttribute('aria-expanded', 'false'));
  };
  if (!page) { close(); return; }
  page.addEventListener('animationend', event => {
    if (event.target === page) close();
  }, { once: true });
  window.setTimeout(close, 360);
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}
function rgbToHex(r, g, b) {
  const c = v => Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, '0');
  return '#' + c(r) + c(g) + c(b);
}
function rgbToHsv(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
    if (h < 0) h += 1;
  }
  return [h, max === 0 ? 0 : d / max, max];
}
function hsvToRgb(h, s, v) {
  const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
  const parts = [[v,t,p],[q,v,p],[p,v,t],[p,q,v],[t,p,v],[v,p,q]][i % 6];
  return parts;
}
function applyThemeColor(hex) {
  themeColor = hex;
  const [h, s, v] = rgbToHsv(...hexToRgb(hex));
  const root = document.documentElement.style;
  const mk = (ns, nv) => rgbToHex(...hsvToRgb(h, Math.max(0, Math.min(1, ns)), Math.max(0, Math.min(1, nv))));
  const colors = { primary: hex, light1: mk(s, v * 1.05), light2: mk(s * .75, v * 1.05), light3: mk(s * .65, v * 1.05), dark1: mk(s, v * .75), dark2: mk(s * 1.05, v * .5), dark3: mk(s * 1.1, v * .4) };
  Object.entries(colors).forEach(([key, value]) => root.setProperty('--theme-' + key.replace(/[0-9]/g, m => '-' + m), value));
  // Keep the exact variable names consumed by the upstream Fluent stylesheet.
  root.setProperty('--theme-primary', colors.primary);
  root.setProperty('--theme-light-1', colors.light1);
  root.setProperty('--theme-light-2', colors.light2);
  root.setProperty('--theme-light-3', colors.light3);
  root.setProperty('--theme-dark-1', colors.dark1);
  root.setProperty('--theme-dark-2', colors.dark2);
  root.setProperty('--theme-dark-3', colors.dark3);
  saveSettings();
}

function hideFloating() {
  window.MsintXUI?.ClosePopups();
}
function highlightSource(source) {
  const tokenPattern = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\`(?:\\.|[^\`\\])*\`|<\/?[A-Za-z][\w.-]*|\b(?:true|false|null|undefined|new|const|let|var|return|async|await|function|class|import|from|export|default)\b|\b\d+(?:\.\d+)?\b|\/?>)/g;
  let result = '';
  let lastIndex = 0;
  for (const match of source.matchAll(tokenPattern)) {
    result += esc(source.slice(lastIndex, match.index));
    const token = match[0];
    let type = 'plain';
    if (token.startsWith('//')) type = 'comment';
    else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) type = 'string';
    else if (token.startsWith('<') || token === '/>' || token === '>') type = 'tag';
    else if (/^(true|false|null|undefined|new|const|let|var|return|async|await|function|class|import|from|export|default)$/.test(token)) type = 'keyword';
    else if (/^\d/.test(token)) type = 'number';
    result += '<span class="dx-code-token dx-code-token--' + type + '">' + esc(token) + '</span>';
    lastIndex = match.index + token.length;
  }
  return result + esc(source.slice(lastIndex));
}
function openSourceDialog(title, source) {
  const codeView = document.createElement('pre');
  codeView.className = 'dx-code-view';
  const code = document.createElement('code');
  code.innerHTML = highlightSource(source);
  codeView.append(code);

  ContentDialog.Show(
    codeView,
    title + (language === 'en-US' ? ' Source code' : ' 源代码'),
    [
      { text: language === 'en-US' ? 'Copy source code' : '复制源代码', primary: true, onClick: () => copySource(source) },
      { text: language === 'en-US' ? 'Close' : '关闭', value: 'close' }
    ]
  );
}
async function copySource(source, button = null) {
  try {
    await navigator.clipboard.writeText(source);
  } catch {
    const field = document.createElement('textarea');
    field.value = source;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    try { document.execCommand('copy'); } finally { field.remove(); }
  }
  if (button) {
    const previous = button.textContent;
    button.textContent = language === 'en-US' ? 'Copied' : '已复制';
    setTimeout(() => { if (button.isConnected) button.textContent = previous; }, 1200);
  }
}

function filterIcons(query) {
  const grid = document.querySelector('[data-icon-grid]');
  if (!grid) return;
  const term = query.trim().toLowerCase();
  grid.querySelectorAll('[data-icon-name]').forEach(card => {
    card.hidden = !card.dataset.iconName.toLowerCase().includes(term);
  });
}
function refreshIconTheme() {
  const suffix = theme === 'dark' ? 'white' : 'black';
  const selected = document.querySelector('[data-icon-selected]');
  const name = selected?.textContent || 'Accept';
  const preview = document.querySelector('[data-icon-preview]');
  if (preview) preview.src = iconUrl(name, suffix);
  document.querySelectorAll('[data-icon-name] img').forEach(img => {
    const card = img.closest('[data-icon-name]');
    img.src = iconUrl(card.dataset.iconName, suffix);
  });
}
function iconUrl(name, suffix = theme === 'dark' ? 'white' : 'black') {
  return './FluentHTML/icons/' + name + '_' + suffix + '.svg';
}

app.addEventListener('click', event => {
  if (event.target.closest('[data-nav-scrim]')) {
    const nav = document.querySelector('.gallery-nav');
    nav.dataset.open = 'false';
    document.querySelector('[data-nav-scrim]').hidden = true;
    document.querySelectorAll('[data-nav-toggle]').forEach(button => button.setAttribute('aria-expanded', 'false'));
    return;
  }
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    currentPage = pageButton.dataset.page;
    const nav = document.querySelector('.gallery-nav');
    hideFloating();
    renderCurrentPage();
    if (nav?.dataset.narrow === 'true' && nav.dataset.open === 'true') {
      closeMobileNavigationAfterTransition();
    } else {
      nav.dataset.open = 'false';
      document.querySelector('[data-nav-scrim]').hidden = true;
    }
    return;
  }

  if (event.target.closest('[data-nav-toggle]')) {
    const nav = document.querySelector('.gallery-nav');
    if (nav.dataset.narrow === 'true') {
      nav.dataset.open = nav.dataset.open !== 'true';
      document.querySelector('[data-nav-scrim]').hidden = nav.dataset.open !== 'true';
      document.querySelectorAll('[data-nav-toggle]').forEach(button => button.setAttribute('aria-expanded', nav.dataset.open));
    } else {
      nav.dataset.collapsed = nav.dataset.collapsed !== 'true';
    }
    positionNavIndicator();
    return;
  }

  const sourceButton = event.target.closest('[data-source-code]');
  if (sourceButton) {
    openSourceDialog(sourceButton.dataset.sourceTitle || '', sourceButton.dataset.sourceCode || '');
    return;
  }
  if (event.target.closest('[data-open-dialog]')) {
    ContentDialog.Show(language === 'en-US' ? 'This is a message dialog with a mask overlay.' : '这是一个带遮罩层的消息对话框。', language === 'en-US' ? 'Title' : '标题', OKCancel);
    return;
  }
  const flyoutButton = event.target.closest('[data-open-flyout]');
  if (flyoutButton) {
    Flyout.Show(flyoutButton, language === 'en-US' ? 'Flyout content' : '浮出控件内容');
    return;
  }
  const tipButton = event.target.closest('[data-open-tip]');
  if (tipButton) {
    TeachingTip.Show(tipButton, language === 'en-US' ? 'Title' : '标题', language === 'en-US' ? 'Helpful guidance message.' : '这是一条帮助提示信息。');
    return;
  }

  const color = event.target.closest('[data-color]');
  if (color) {
    applyThemeColor(color.dataset.color);
    app.querySelectorAll('[data-color]').forEach(x => x.dataset.selected = String(x === color));
  }

  const iconCard = event.target.closest('[data-icon-name]');
  if (iconCard) {
    const name = iconCard.dataset.iconName;
    app.querySelectorAll('[data-icon-name]').forEach(x => x.dataset.selected = String(x === iconCard));
    const selected = app.querySelector('[data-icon-selected]');
    const preview = app.querySelector('[data-icon-preview]');
    if (selected) selected.textContent = name;
    if (preview) { preview.src = iconUrl(name); preview.alt = name; }
    app.querySelector('[data-icon-name-value]').textContent = name;
    app.querySelector('[data-icon-enum]').textContent = 'FluentIcon.' + name;
  }

  const url = event.target.closest('[data-open-url]');
  if (url) window.open(url.dataset.openUrl, '_blank', 'noopener,noreferrer');
});

app.addEventListener('input', event => {
  if (event.target.matches('[data-custom-color]')) {
    applyThemeColor(event.target.value);
    app.querySelectorAll('[data-color]').forEach(x => x.dataset.selected = 'false');
    const custom = event.target.closest('.setcard__color--custom');
    if (custom) custom.style.background = event.target.value;
  }
});


app.addEventListener('change', event => {
  const target = event.target;
  const combo = target.closest?.('[data-combo]');
  if (combo && event.detail?.value !== undefined) {
    const value = event.detail.value;
    const index = Number(event.detail.index ?? combo.dataset.selectedIndex ?? 0);
    if (combo.hasAttribute('data-theme-color')) {
      const colors = (combo.dataset.colors || '').split('|');
      if (colors[index]) applyThemeColor(colors[index]);
    }
    if (combo.hasAttribute('data-language')) {
      language = value === 'English(US)' ? 'en-US' : 'zh-CN';
      saveSettings();
      renderCurrentPage();
    }
  }

  const switchControl = target.closest?.('[data-switch]');
  if (switchControl?.dataset.setting === 'mica' && typeof event.detail?.checked === 'boolean') {
    micaEnabled = event.detail.checked;
    applyMica();
    saveSettings();
  }
});

app.addEventListener('submit', event => {
  const form = event.target.closest('[data-icon-search-form]');
  if (!form) return;
  event.preventDefault();
  filterIcons(form.querySelector('[data-icon-search]')?.value || '');
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideFloating();
});

window.addEventListener('resize', () => {
  const narrow = isNarrowLayout();
  document.documentElement.dataset.narrowWindow = narrow ? 'true' : 'false';
  const nav = document.querySelector('.gallery-nav');
  if (nav) { nav.dataset.narrow = String(narrow); if (!narrow) { nav.dataset.open = 'false'; document.querySelector('[data-nav-scrim]').hidden = true; } }
  positionNavIndicator();
});
window.addEventListener('scroll', positionNavIndicator, true);

applyThemeColor(themeColor);
applyMica();
shell();
