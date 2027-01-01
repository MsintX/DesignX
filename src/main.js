const navItems = [
  ['basic', 'Basic input', 'Tiles'],
  ['text', 'Text', 'Document'],
  ['status', 'Status & info', 'Info'],
  ['nav', 'Navigation', 'Layout'],
  ['view', 'View', 'View'],
  ['icons', 'Icons', 'Photo'],
  ['dialog', 'Dialogs', 'Message'],
  ['settings', 'Settings', 'Setting']
];

let currentPage = 'basic';
const theme = 'light';
let savedSettings = {};
try { savedSettings = JSON.parse(localStorage.getItem('designx.settings') || '{}') || {}; } catch { savedSettings = {}; }
let themeColor = /^#[0-9a-f]{6}$/i.test(savedSettings.themeColor || '') ? savedSettings.themeColor : '#0078D4';
let language = savedSettings.language === 'en-US' ? 'en-US' : 'zh-CN';
let micaEnabled = savedSettings.micaEnabled !== false;

const app = document.querySelector('#app');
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
    ? { basic: 'Basic input', text: 'Text', status: 'Status & info', nav: 'Navigation', view: 'View', icons: 'Icons', dialog: 'Dialogs', settings: 'Settings' }
    : { basic: '基本输入', text: '文本', status: '状态与信息', nav: '导航', view: '视图', icons: '图标', dialog: '对话框', settings: '设置' };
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
  if (menuText) menuText.textContent = language === 'en-US' ? 'Menu' : '开始';
  const menuButton = document.querySelector('.gallery-nav__menu-btn');
  if (menuButton) menuButton.setAttribute('aria-label', language === 'en-US' ? 'Menu' : '开始');
}

function shell() {
  app.innerHTML =
    '<div class="gallery-window">' +
      '<div class="gallery-window__main">' +
        '<button class="gallery-nav__fab" data-nav-toggle aria-label="Toggle navigation">☰</button>' +
        '<div class="gallery-nav__scrim" data-nav-scrim hidden></div>' +
        '<nav class="gallery-nav" data-collapsed="false" data-narrow="' + (window.innerWidth < 640) + '" data-open="false">' +
          '<button type="button" class="gallery-nav__menu-btn" data-nav-toggle aria-label="' + (language === 'en-US' ? 'Menu' : '开始') + '"><span class="gallery-nav__menu-icon"><img src="' + iconUrl('Menu') + '" alt="" draggable="false"></span><span class="gallery-nav__menu-text">' + (language === 'en-US' ? 'Menu' : '开始') + '</span></button>' +
          '<div class="gallery-nav__indicator"></div>' +
          '<div class="dx-nav-top">' + navItems.slice(0, 7).map(item => navButton(item)).join('') + '</div>' +
          '<div class="gallery-nav__stretch"></div><div class="gallery-nav__separator"></div>' +
          '<div class="dx-nav-bottom">' + navButton(navItems[7]) + '</div>' +
        '</nav>' +
        '<main class="gallery-window__stack"><div class="gallery-window__page" id="page-content"></div></main>' +
      '</div>' +
    '</div>';
  document.documentElement.dataset.narrowWindow = window.innerWidth < 640 ? 'true' : 'false';
  applyMica();
  renderCurrentPage();
}

function navButton(item) {
  const label = navLabel(item);
  return '<button type="button" class="gallery-nav__item" data-page="' + item[0] + '" data-selected="' + (item[0] === currentPage) + '" aria-label="' + label + '">' +
    '<span class="gallery-nav__item-icon"><img src="' + iconUrl(item[2]) + '" alt="" draggable="false"></span><span class="gallery-nav__item-text">' + label + '</span></button>';
}

function renderCurrentPage() {
  const target = document.querySelector('#page-content');
  if (!target) return;
  target.classList.remove('gallery-page-enter');
  target.innerHTML = renderPage(currentPage, theme, themeColor, language, micaEnabled);
  void target.offsetWidth;
  target.classList.add('gallery-page-enter');
  document.querySelectorAll('[data-page]').forEach(el => el.dataset.selected = String(el.dataset.page === currentPage));
  updateNavigationLabels();
  positionNavIndicator();
  positionPivotIndicator();
  if (currentPage === 'icons') filterIcons('');
}

function positionPivotIndicator() {
  document.querySelectorAll('.fluent-Pivot').forEach(parent => {
    const active = parent.querySelector('.fluent-Pivot__item[data-selected="true"]') || parent.querySelector('.fluent-Pivot__item');
    const indicator = parent.querySelector('.fluent-Pivot__indicator');
    if (active && indicator) {
      indicator.style.transform = 'translateX(' + (active.offsetLeft + active.offsetWidth / 2 - 8) + 'px)';
      indicator.style.width = '16px';
    }
  });
}
function positionNavIndicator() {
  const nav = document.querySelector('.gallery-nav');
  const indicator = document.querySelector('.gallery-nav__indicator');
  const active = document.querySelector('.gallery-nav__item[data-selected="true"]');
  if (!nav || !indicator || !active) return;
  const nr = nav.getBoundingClientRect();
  const ar = active.getBoundingClientRect();
  indicator.style.transform = 'translateY(' + (ar.top - nr.top + (ar.height - 16) / 2) + 'px)';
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
function closeDialog(mask) {
  if (!mask || mask.dataset.closing === 'true') return;
  mask.dataset.closing = 'true';
  mask.classList.remove('fluent-DialogMask--enter');
  mask.classList.add('fluent-DialogMask--leave');
  const dialog = mask.querySelector('.fluent-Dialog');
  if (dialog) {
    dialog.classList.remove('fluent-Dialog--enter');
    dialog.classList.add('fluent-Dialog--leave');
  }
  setTimeout(() => mask.remove(), 100);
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
function openDialog(options = {}) {
  if (document.querySelector('[data-dialog-mask]')) return;
  const title = options.title || 'Title';
  const content = options.content || 'This is a message dialog with a mask overlay.';
  const buttons = options.buttons || '<button class="fluent-Button" data-close-dialog>Cancel</button><button class="fluent-Button fluent-PrimaryButton" data-close-dialog>OK</button>';
  const mask = document.createElement('div');
  mask.className = 'fluent-DialogMask';
  mask.dataset.dialogMask = 'true';
  if (options.source !== undefined) mask.dataset.sourceCode = options.source;
  mask.innerHTML = '<div class="fluent-Dialog" role="dialog" aria-modal="true" aria-labelledby="dx-dialog-title"><div class="fluent-Dialog__body"><div class="fluent-Dialog__title" id="dx-dialog-title">' + esc(title) + '</div><div class="fluent-Dialog__content">' + content + '</div></div><div class="fluent-Dialog__buttons">' + buttons + '</div></div>';
  mask.addEventListener('click', e => {
    const copyButton = e.target.closest('[data-copy-source]');
    if (copyButton) {
      copySource(mask.dataset.sourceCode || '', copyButton);
      return;
    }
    if (e.target === mask || e.target.closest('[data-close-dialog]')) closeDialog(mask);
  });
  document.body.append(mask);
  const dialog = mask.querySelector('.fluent-Dialog');
  requestAnimationFrame(() => {
    if (mask.isConnected && mask.dataset.closing !== 'true') {
      mask.classList.add('fluent-DialogMask--enter');
      if (dialog) dialog.classList.add('fluent-Dialog--enter');
    }
  });
}
function openSourceDialog(title, source) {
  openDialog({
    title: title + (language === 'en-US' ? ' Source code' : ' 源代码'),
    content: '<pre class="dx-code-view"><code>' + highlightSource(source) + '</code></pre>',
    source,
    buttons: '<button class="fluent-Button fluent-PrimaryButton" data-copy-source>' + (language === 'en-US' ? 'Copy source code' : '复制源代码') + '</button><button class="fluent-Button" data-close-dialog>' + (language === 'en-US' ? 'Close' : '关闭') + '</button>'
  });
}
async function copySource(source, button) {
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
  const previous = button.textContent;
  button.textContent = language === 'en-US' ? 'Copied' : '已复制';
  setTimeout(() => { if (button.isConnected) button.textContent = previous; }, 1200);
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
  return './src/icons/' + name + '_black.svg';
}

app.addEventListener('click', event => {
  if (event.target.closest('[data-nav-scrim]')) {
    const nav = document.querySelector('.gallery-nav');
    nav.dataset.open = 'false';
    document.querySelector('[data-nav-scrim]').hidden = true;
    return;
  }
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    currentPage = pageButton.dataset.page;
    const nav = document.querySelector('.gallery-nav');
    nav.dataset.open = 'false';
    document.querySelector('[data-nav-scrim]').hidden = true;
    hideFloating();
    renderCurrentPage();
    return;
  }

  if (event.target.closest('[data-nav-toggle]')) {
    const nav = document.querySelector('.gallery-nav');
    if (window.innerWidth < 640) {
      nav.dataset.open = nav.dataset.open !== 'true';
      document.querySelector('[data-nav-scrim]').hidden = nav.dataset.open !== 'true';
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
  const copyButton = event.target.closest('[data-copy-source]');
  if (copyButton) {
    const mask = copyButton.closest('[data-dialog-mask]');
    copySource(mask?.dataset.sourceCode || '', copyButton);
    return;
  }
  if (event.target.closest('[data-open-dialog]')) {
    ContentDialog.Show('This is a message dialog with a mask overlay.', 'Title', OKCancel);
    return;
  }
  const flyoutButton = event.target.closest('[data-open-flyout]');
  if (flyoutButton) {
    Flyout.Show(flyoutButton, 'Flyout content');
    return;
  }
  const tipButton = event.target.closest('[data-open-tip]');
  if (tipButton) {
    TeachingTip.Show(tipButton, 'Title', 'Helpful guidance message.');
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
  if (combo) {
    const value = event.detail?.value ?? combo.querySelector('input')?.value ?? combo.querySelector('span:not(.fluent-ComboBox__chevron)')?.textContent ?? '';
    const index = Number(event.detail?.index ?? combo.dataset.selectedIndex ?? 0);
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

app.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-switch]')) {
    event.preventDefault();
    event.target.click();
  }
  if (event.key === 'Escape') {
    closeDialog(document.querySelector('[data-dialog-mask]'));
    hideFloating();
  }
});

window.addEventListener('resize', () => {
  const narrow = window.innerWidth < 640;
  document.documentElement.dataset.narrowWindow = narrow ? 'true' : 'false';
  const nav = document.querySelector('.gallery-nav');
  if (nav) { nav.dataset.narrow = String(narrow); if (!narrow) { nav.dataset.open = 'false'; document.querySelector('[data-nav-scrim]').hidden = true; } }
  positionNavIndicator();
  positionPivotIndicator();
});
window.addEventListener('scroll', positionNavIndicator, true);

applyThemeColor(themeColor);
applyMica();
shell();
