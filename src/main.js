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
let selectedDate = new Date(2026, 6, 30);
let calendarView = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
let flipIndex = 0;
let flyoutNode = null;
let tipNode = null;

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
  document.querySelectorAll('.f-nav__item[data-page]').forEach(button => {
    const item = navItems.find(entry => entry[0] === button.dataset.page);
    if (!item) return;
    const label = navLabel(item);
    button.setAttribute('aria-label', label);
    const text = button.querySelector('.f-nav__item-text');
    if (text) text.textContent = label;
  });
  const menuText = document.querySelector('.f-nav__menu-text');
  if (menuText) menuText.textContent = language === 'en-US' ? 'Menu' : '开始';
  const menuButton = document.querySelector('.f-nav__menu-btn');
  if (menuButton) menuButton.setAttribute('aria-label', language === 'en-US' ? 'Menu' : '开始');
}

function shell() {
  app.innerHTML =
    '<div class="f-window">' +
      '<div class="f-window__main">' +
        '<button class="f-nav__fab" data-nav-toggle aria-label="Toggle navigation">☰</button>' +
        '<div class="f-nav__scrim" data-nav-scrim hidden></div>' +
        '<nav class="f-nav" data-collapsed="false" data-narrow="' + (window.innerWidth < 640) + '" data-open="false">' +
          '<button type="button" class="f-nav__menu-btn" data-nav-toggle aria-label="' + (language === 'en-US' ? 'Menu' : '开始') + '"><span class="f-nav__menu-icon"><img src="' + iconUrl('Menu') + '" alt="" draggable="false"></span><span class="f-nav__menu-text">' + (language === 'en-US' ? 'Menu' : '开始') + '</span></button>' +
          '<div class="f-nav__indicator"></div>' +
          '<div class="dx-nav-top">' + navItems.slice(0, 7).map(item => navButton(item)).join('') + '</div>' +
          '<div class="f-nav__stretch"></div><div class="f-nav__separator"></div>' +
          '<div class="dx-nav-bottom">' + navButton(navItems[7]) + '</div>' +
        '</nav>' +
        '<main class="f-window__stack"><div class="f-window__page" id="page-content"></div></main>' +
      '</div>' +
    '</div>';
  document.documentElement.dataset.narrowWindow = window.innerWidth < 640 ? 'true' : 'false';
  applyMica();
  renderCurrentPage();
}

function navButton(item) {
  const label = navLabel(item);
  return '<button type="button" class="f-nav__item" data-page="' + item[0] + '" data-selected="' + (item[0] === currentPage) + '" aria-label="' + label + '">' +
    '<span class="f-nav__item-icon"><img src="' + iconUrl(item[2]) + '" alt="" draggable="false"></span><span class="f-nav__item-text">' + label + '</span></button>';
}

function renderCurrentPage() {
  const target = document.querySelector('#page-content');
  if (!target) return;
  target.classList.remove('f-page-enter');
  target.innerHTML = renderPage(currentPage, theme, themeColor, language, micaEnabled);
  void target.offsetWidth;
  target.classList.add('f-page-enter');
  document.querySelectorAll('[data-page]').forEach(el => el.dataset.selected = String(el.dataset.page === currentPage));
  updateNavigationLabels();
  positionNavIndicator();
  positionPivotIndicator();
  if (currentPage === 'icons') filterIcons('');
}

function positionPivotIndicator() {
  document.querySelectorAll('.f-pivot').forEach(parent => {
    const active = parent.querySelector('.f-pivot__item[data-selected="true"]') || parent.querySelector('.f-pivot__item');
    const indicator = parent.querySelector('.f-pivot__indicator');
    if (active && indicator) {
      indicator.style.transform = 'translateX(' + (active.offsetLeft + active.offsetWidth / 2 - 8) + 'px)';
      indicator.style.width = '16px';
    }
  });
}
function positionNavIndicator() {
  const nav = document.querySelector('.f-nav');
  const indicator = document.querySelector('.f-nav__indicator');
  const active = document.querySelector('.f-nav__item[data-selected="true"]');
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
  document.querySelectorAll('.dx-floating-menu').forEach(node => node.remove());
  if (flyoutNode) { flyoutNode.remove(); flyoutNode = null; }
  if (tipNode) { tipNode.remove(); tipNode = null; }
}
function openMenu(anchor, items, choose, options = {}) {
  hideFloating();
  const r = anchor.getBoundingClientRect();
  const menu = document.createElement('div');
  const isCombo = options.alignSelected === true;
  const selectedIndex = Math.max(0, Math.min(Number(options.selectedIndex) || 0, items.length - 1));
  menu.className = 'f-menu dx-floating-menu' + (isCombo ? ' dx-combo-menu' : '');
  menu.style.position = 'fixed';
  menu.style.left = Math.max(4, Math.min(r.left, innerWidth - Math.max(r.width, 190))) + 'px';
  menu.style.minWidth = Math.max(r.width, 160) + 'px';
  menu.style.top = '0px';
  if (isCombo) {
    menu.style.maxWidth = 'calc(100vw - 8px)';
    menu.style.overflowX = 'hidden';
    menu.style.animation = 'none';
  }
  menu.setAttribute('role', 'listbox');
  menu.innerHTML = items.map((item, i) => '<div role="option" aria-selected="' + (isCombo && i === selectedIndex) + '" class="f-menu__item' + (isCombo && i === selectedIndex ? ' dx-combo-menu__selected' : '') + '" data-selected="' + (isCombo && i === selectedIndex) + '" data-menu-choice="' + i + '">' + esc(item) + '</div>').join('');
  menu.addEventListener('click', e => {
    const choice = e.target.closest('[data-menu-choice]');
    if (!choice) return;
    choose(Number(choice.dataset.menuChoice), items[Number(choice.dataset.menuChoice)]);
    menu.remove();
  });
  document.body.append(menu);

  if (isCombo) {
    const selected = menu.querySelector('.dx-combo-menu__selected');
    if (selected && menu.scrollHeight > menu.clientHeight) {
      menu.scrollTop = Math.max(0, selected.offsetTop - (menu.clientHeight - selected.offsetHeight) / 2);
    }
    const menuRect = menu.getBoundingClientRect();
    const selectedRect = selected?.getBoundingClientRect();
    const selectedCenter = selectedRect ? selectedRect.top + selectedRect.height / 2 : menuRect.top + menuRect.height / 2;
    const desiredTop = r.top + r.height / 2 - (selectedCenter - menuRect.top);
    const top = Math.max(4, Math.min(desiredTop, innerHeight - menuRect.height - 4));
    menu.style.top = top + 'px';

    const originY = selectedRect ? selectedRect.top + selectedRect.height / 2 - menuRect.top : menuRect.height / 2;
    menu.style.transformOrigin = 'center ' + originY + 'px';
    menu.style.transition = 'none';
    menu.style.transform = 'scaleY(0)';
    menu.style.opacity = '0';
    void menu.offsetHeight;
    requestAnimationFrame(() => {
      if (!menu.isConnected) return;
      menu.style.transition = 'transform 180ms cubic-bezier(0.08, 0.72, 0.18, 1), opacity 120ms ease-out';
      menu.style.transform = 'scaleY(1)';
      menu.style.opacity = '1';
    });
  } else {
    const menuHeight = Math.min(menu.scrollHeight, 280);
    menu.style.top = Math.max(4, Math.min(r.bottom + 4, innerHeight - menuHeight - 4)) + 'px';
  }
}
function closeDialog(mask) {
  if (!mask || mask.dataset.closing === 'true') return;
  mask.dataset.closing = 'true';
  mask.classList.remove('f-dialog-mask--enter');
  mask.classList.add('f-dialog-mask--leave');
  const dialog = mask.querySelector('.f-dialog');
  if (dialog) {
    dialog.classList.remove('f-dialog--enter');
    dialog.classList.add('f-dialog--leave');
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
  const buttons = options.buttons || '<button class="f-btn" data-close-dialog>Cancel</button><button class="f-btn f-btn--primary" data-close-dialog>OK</button>';
  const mask = document.createElement('div');
  mask.className = 'f-dialog-mask';
  mask.dataset.dialogMask = 'true';
  if (options.source !== undefined) mask.dataset.sourceCode = options.source;
  mask.innerHTML = '<div class="f-dialog" role="dialog" aria-modal="true" aria-labelledby="dx-dialog-title"><div class="f-dialog__body"><div class="f-dialog__title" id="dx-dialog-title">' + esc(title) + '</div><div class="f-dialog__content">' + content + '</div></div><div class="f-dialog__buttons">' + buttons + '</div></div>';
  mask.addEventListener('click', e => {
    const copyButton = e.target.closest('[data-copy-source]');
    if (copyButton) {
      copySource(mask.dataset.sourceCode || '', copyButton);
      return;
    }
    if (e.target === mask || e.target.closest('[data-close-dialog]')) closeDialog(mask);
  });
  document.body.append(mask);
  const dialog = mask.querySelector('.f-dialog');
  requestAnimationFrame(() => {
    if (mask.isConnected && mask.dataset.closing !== 'true') {
      mask.classList.add('f-dialog-mask--enter');
      if (dialog) dialog.classList.add('f-dialog--enter');
    }
  });
}
function openSourceDialog(title, source) {
  openDialog({
    title: title + (language === 'en-US' ? ' Source code' : ' 源代码'),
    content: '<pre class="dx-code-view"><code>' + highlightSource(source) + '</code></pre>',
    source,
    buttons: '<button class="f-btn f-btn--primary" data-copy-source>' + (language === 'en-US' ? 'Copy source code' : '复制源代码') + '</button><button class="f-btn" data-close-dialog>' + (language === 'en-US' ? 'Close' : '关闭') + '</button>'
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
function openFlyout(anchor, isTip) {
  hideFloating();
  const r = anchor.getBoundingClientRect();
  const node = document.createElement('div');
  if (isTip) {
    node.className = 'f-teachingtip';
    node.innerHTML = '<div class="f-teachingtip__title">Title</div><div class="f-teachingtip__content">This is a teaching tip that guides the user.</div><div class="f-teachingtip__actions"><button class="f-btn f-btn--primary" data-floating-close>Got it</button><button class="f-btn" data-floating-close>Close</button></div>';
    node.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px';
    node.style.top = Math.min(r.bottom + 8, innerHeight - 160) + 'px';
    tipNode = node;
  } else {
    node.className = 'f-flyout f-flyout--dropdown';
    node.innerHTML = '<div class="f-flyout__title">Flyout</div><div class="f-flyout__content">Flyout content goes here.</div>';
    node.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px';
    node.style.top = Math.min(r.bottom + 8, innerHeight - 110) + 'px';
    flyoutNode = node;
  }
  document.body.append(node);
  requestAnimationFrame(() => node.dataset.show = 'true');
}
function formatDate(date) {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}
function closeCalendarPopup() {
  const popup = document.querySelector('[data-calendar-popup]');
  if (!popup) return;
  if (popup._reposition) {
    window.removeEventListener('resize', popup._reposition);
    window.removeEventListener('scroll', popup._reposition, true);
  }
  if (popup._anchor) popup._anchor.dataset.open = 'false';
  popup.remove();
}

function renderCalendar(anchor) {
  const wrapper = anchor?.closest('[data-datepicker]');
  if (!wrapper) return;
  const y = calendarView.getFullYear(), m = calendarView.getMonth();
  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = new Date();
  let cells = '';
  for (let i = 0; i < firstDay; i++) cells += '<button type="button" class="f-datepicker__day" data-empty="true" disabled></button>';
  for (let d = 1; d <= daysInMonth; d++) {
    const chosen = selectedDate.getFullYear() === y && selectedDate.getMonth() === m && selectedDate.getDate() === d;
    const isToday = today.getFullYear() === y && today.getMonth() === m && today.getDate() === d;
    cells += '<button type="button" class="f-datepicker__day" data-date-day="' + d + '" data-selected="' + chosen + '" data-today="' + isToday + '">' + d + '</button>';
  }
  let total = firstDay + daysInMonth;
  while (total % 7 !== 0) { cells += '<button type="button" class="f-datepicker__day" data-empty="true" disabled></button>'; total++; }

  closeCalendarPopup();
  anchor.dataset.open = 'true';
  const popup = document.createElement('div');
  popup.className = 'f-datepicker__popup dx-floating-menu';
  popup.dataset.calendarPopup = 'true';
  popup.innerHTML =
    '<div class="f-datepicker__header">' +
      '<div style="display:flex;gap:2px">' +
        '<button type="button" class="f-datepicker__nav" title="' + (language === 'en-US' ? 'Previous year' : '上一年') + '" data-cal-nav="-12">«</button>' +
        '<button type="button" class="f-datepicker__nav" title="' + (language === 'en-US' ? 'Previous month' : '上一月') + '" data-cal-nav="-1">‹</button>' +
      '</div>' +
      '<span class="f-datepicker__title">' + (language === 'en-US' ? ['January','February','March','April','May','June','July','August','September','October','November','December'][m] + ' ' + y : y + ' 年 ' + (m + 1) + ' 月') + '</span>' +
      '<div style="display:flex;gap:2px">' +
        '<button type="button" class="f-datepicker__nav" title="' + (language === 'en-US' ? 'Next month' : '下一月') + '" data-cal-nav="1">›</button>' +
        '<button type="button" class="f-datepicker__nav" title="' + (language === 'en-US' ? 'Next year' : '下一年') + '" data-cal-nav="12">»</button>' +
      '</div>' +
    '</div>' +
    '<div class="f-datepicker__week">' + (language === 'en-US' ? ['Su','Mo','Tu','We','Th','Fr','Sa'] : ['日','一','二','三','四','五','六']).map(x => '<span>' + x + '</span>').join('') + '</div>' +
    '<div class="f-datepicker__grid">' + cells + '</div>';
  document.body.append(popup);

  const place = () => {
    const r = wrapper.getBoundingClientRect();
    const h = popup.offsetHeight || 280;
    const above = r.bottom + h > innerHeight && r.top > h;
    popup.dataset.above = String(above);
    popup.style.left = Math.max(4, Math.min(r.left, innerWidth - popup.offsetWidth - 4)) + 'px';
    popup.style.top = (above ? Math.max(4, r.top - h - 4) : Math.min(r.bottom + 4, innerHeight - h - 4)) + 'px';
  };
  place();
  popup.addEventListener('click', event => {
    const nav = event.target.closest('[data-cal-nav]');
    if (nav) {
      calendarView.setMonth(calendarView.getMonth() + Number(nav.dataset.calNav));
      renderCalendar(anchor);
      return;
    }
    const day = event.target.closest('[data-date-day]');
    if (day) {
      selectedDate = new Date(calendarView.getFullYear(), calendarView.getMonth(), Number(day.dataset.dateDay));
      wrapper.dataset.date = formatDate(selectedDate);
      const label = anchor.querySelector('.f-datepicker__text');
      if (label) label.textContent = formatDate(selectedDate);
      closeCalendarPopup();
    }
  });
  const reposition = () => { if (popup.isConnected) place(); };
  popup._reposition = reposition;
  popup._anchor = anchor;
  window.addEventListener('resize', reposition);
  window.addEventListener('scroll', reposition, true);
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

document.addEventListener('click', event => {
  if (!flyoutNode && !tipNode) return;
  if (event.target.closest('.f-flyout, .f-teachingtip')) return;
  if (event.target.closest('[data-open-flyout], [data-open-tip]')) return;
  hideFloating();
});

app.addEventListener('click', event => {
  if (event.target.closest('[data-nav-scrim]')) {
    const nav = document.querySelector('.f-nav');
    nav.dataset.open = 'false';
    document.querySelector('[data-nav-scrim]').hidden = true;
    return;
  }
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    currentPage = pageButton.dataset.page;
    const nav = document.querySelector('.f-nav');
    nav.dataset.open = 'false';
    document.querySelector('[data-nav-scrim]').hidden = true;
    hideFloating();
    renderCurrentPage();
    return;
  }

  if (event.target.closest('[data-nav-toggle]')) {
    const nav = document.querySelector('.f-nav');
    if (window.innerWidth < 640) {
      nav.dataset.open = nav.dataset.open !== 'true';
      document.querySelector('[data-nav-scrim]').hidden = nav.dataset.open !== 'true';
    } else {
      nav.dataset.collapsed = nav.dataset.collapsed !== 'true';
    }
    positionNavIndicator();
    return;
  }

  const toggle = event.target.closest('[data-toggle]');
  if (toggle) {
    const checked = toggle.dataset.checked !== 'true';
    toggle.dataset.checked = String(checked);
    toggle.setAttribute('aria-pressed', String(checked));
  }

  const checkbox = event.target.closest('[data-checkbox]');
  if (checkbox) {
    let state = checkbox.dataset.checked === 'true' ? 1 : 0;
    state = checkbox.hasAttribute('data-tristate') ? (state + 1) % 3 : 1 - state;
    checkbox.dataset.checked = String(state === 1);
    const box = checkbox.querySelector('.f-checkbox__box');
    if (box) box.innerHTML = state === 1 ? '<svg viewBox="0 0 13 13" width="13" height="13"><path d="m2 6.5 3 3 6-6" fill="none" stroke="white" stroke-width="1.5"/></svg>' : state === 2 ? '<span class="f-checkbox__dash"></span>' : '';
    checkbox.setAttribute('aria-checked', state === 2 ? 'mixed' : String(state === 1));
  }

  const radio = event.target.closest('[data-radio]');
  if (radio) {
    app.querySelectorAll('[data-radio][data-group="' + radio.dataset.group + '"]').forEach(item => {
      item.dataset.checked = String(item === radio);
      item.setAttribute('aria-checked', String(item === radio));
    });
  }

  const sw = event.target.closest('[data-switch]');
  if (sw) {
    const checked = sw.dataset.checked !== 'true';
    sw.dataset.checked = String(checked);
    sw.setAttribute('aria-checked', String(checked));
    if (sw.dataset.setting === 'mica') {
      micaEnabled = checked;
      applyMica();
      saveSettings();
    }
  }

  const combo = event.target.closest('[data-combo]');
  if (combo && !event.target.closest('input')) {
    const items = (combo.dataset.items || '').split('|');
    const input = combo.querySelector('input');
    const currentValue = input ? input.value : combo.querySelector('span:not(.f-combo__chevron)')?.textContent || '';
    const selectedIndex = Math.max(0, items.indexOf(currentValue));
    openMenu(combo, items, (index, value) => {
      if (input) input.value = value;
      else combo.querySelector('span:not(.f-combo__chevron)').textContent = value;
      combo.dataset.selectedIndex = index;
      if (combo.hasAttribute('data-theme-color')) {
        const colors = (combo.dataset.colors || '').split('|');
        if (colors[index]) applyThemeColor(colors[index]);
      }
      if (combo.hasAttribute('data-language')) {
        language = value === 'English(US)' ? 'en-US' : 'zh-CN';
        saveSettings();
        renderCurrentPage();
      }
    }, { alignSelected: true, selectedIndex });
  }

  const dateOpen = event.target.closest('.f-datepicker__field');
  if (dateOpen) {
    const existing = document.querySelector('[data-calendar-popup]');
    if (existing) {
      closeCalendarPopup();
      return;
    }
    const wrapper = dateOpen.closest('[data-datepicker]');
    selectedDate = wrapper.dataset.date ? new Date(wrapper.dataset.date + 'T00:00:00') : selectedDate;
    calendarView = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    dateOpen.dataset.open = 'true';
    renderCalendar(dateOpen);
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
  if (event.target.closest('[data-open-dialog]')) openDialog();
  if (event.target.closest('[data-open-flyout]')) openFlyout(event.target.closest('[data-open-flyout]'), false);
  if (event.target.closest('[data-open-tip]')) openFlyout(event.target.closest('[data-open-tip]'), true);
  if (event.target.closest('[data-floating-close], .f-teachingtip__close')) hideFloating();

  const closeBar = event.target.closest('[data-infobar-close]');
  if (closeBar) {
    const bar = closeBar.closest('.f-infobar');
    bar.classList.add('f-infobar--leave');
    setTimeout(() => bar.remove(), 220);
  }

  const passwordToggle = event.target.closest('[data-password-toggle]');
  if (passwordToggle) {
    const input = passwordToggle.parentElement.querySelector('input');
    input.type = input.type === 'password' ? 'text' : 'password';
    passwordToggle.setAttribute('aria-label', input.type === 'password' ? 'Show password' : 'Hide password');
  }

  const spin = event.target.closest('[data-spin]');
  if (spin) {
    const input = spin.closest('.f-spinbox').querySelector('input');
    input.value = String(Math.max(Number(input.min || -9999), Math.min(Number(input.max || 9999), Number(input.value || 0) + Number(spin.dataset.spin))));
  }

  const pivotItem = event.target.closest('.f-pivot__item');
  if (pivotItem) {
    const parent = pivotItem.parentElement;
    parent.querySelectorAll('.f-pivot__item').forEach(x => x.dataset.selected = String(x === pivotItem));
    const indicator = parent.querySelector('.f-pivot__indicator');
    indicator.style.transform = 'translateX(' + (pivotItem.offsetLeft + pivotItem.offsetWidth / 2 - 8) + 'px)';
    indicator.style.width = '16px';
    const value = document.querySelector('[data-pivot-value]');
    if (value) value.textContent = pivotItem.textContent;
  }

  const segmentedItem = event.target.closest('.f-segmented__item');
  if (segmentedItem) {
    const parent = segmentedItem.parentElement;
    parent.querySelectorAll('.f-segmented__item').forEach(x => x.dataset.selected = String(x === segmentedItem));
    const pill = parent.querySelector('.f-segmented__pill');
    pill.style.width = segmentedItem.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + segmentedItem.offsetLeft + 'px)';
  }

  const tab = event.target.closest('.f-tabview__tab');
  if (tab) {
    const parent = tab.closest('.f-tabview');
    const tabs = [...parent.querySelectorAll('.f-tabview__tab')];
    tabs.forEach((x, i) => x.dataset.active = String(x === tab));
    const contents = ['Content of the first tab.', 'Content of the second tab.', 'Content of the third tab.'];
    parent.querySelector('.f-tabview__body').textContent = contents[tabs.indexOf(tab)];
  }

  const crumb = event.target.closest('.f-breadcrumb__item');
  if (crumb) {
    const parent = crumb.closest('.f-breadcrumb');
    parent.querySelectorAll('.f-breadcrumb__item').forEach((x, i) => {
      x.dataset.last = String(x === crumb);
      if (x === crumb) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
    });
  }

  const treeToggle = event.target.closest('[data-tree-toggle]');
  if (treeToggle) {
    const children = treeToggle.nextElementSibling;
    if (children?.classList.contains('dx-tree-children')) {
      children.hidden = !children.hidden;
      const caret = treeToggle.querySelector('.f-tree__caret');
      if (caret) { caret.dataset.open = String(!children.hidden); caret.textContent = children.hidden ? '▸' : '▾'; }
    }
  }

  const flip = event.target.closest('[data-flip], [data-flip-to]');
  if (flip) {
    const container = flip.closest('[data-flipview]');
    const panels = ['<div class="dx-flip-panel">1</div>','<div class="dx-flip-panel dx-flip-panel--two">2</div>','<div class="dx-flip-panel dx-flip-panel--three">3</div>'];
    if (flip.hasAttribute('data-flip-to')) flipIndex = Number(flip.dataset.flipTo);
    else flipIndex = (flipIndex + Number(flip.dataset.flip) + panels.length) % panels.length;
    container.querySelector('.f-flipview__stage').innerHTML = panels[flipIndex];
    container.querySelectorAll('.f-flipview__dot').forEach((dot, i) => dot.dataset.active = String(i === flipIndex));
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
  if (event.target.matches('.f-slider input[type="range"]')) {
    const slider = event.target.closest('.f-slider');
    const value = Number(event.target.value);
    slider.querySelector('.f-slider__passed').style.width = value + '%';
    slider.querySelector('.f-slider__handle').style.left = value + '%';
  }
  if (event.target.matches('[data-custom-color]')) {
    applyThemeColor(event.target.value);
    app.querySelectorAll('[data-color]').forEach(x => x.dataset.selected = 'false');
    const custom = event.target.closest('.setcard__color--custom');
    if (custom) custom.style.background = event.target.value;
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
    document.querySelectorAll('.dx-floating-menu').forEach(x => x.remove());
  }
});

document.addEventListener('click', event => {
  if (!event.target.closest('[data-combo], .dx-floating-menu, [data-datepicker]')) {
    closeCalendarPopup();
    document.querySelectorAll('.dx-floating-menu').forEach(x => x.remove());
  }
});
window.addEventListener('resize', () => {
  const narrow = window.innerWidth < 640;
  document.documentElement.dataset.narrowWindow = narrow ? 'true' : 'false';
  const nav = document.querySelector('.f-nav');
  if (nav) { nav.dataset.narrow = String(narrow); if (!narrow) { nav.dataset.open = 'false'; document.querySelector('[data-nav-scrim]').hidden = true; } }
  positionNavIndicator();
  positionPivotIndicator();
});
window.addEventListener('scroll', positionNavIndicator, true);

applyThemeColor(themeColor);
applyMica();
shell();
