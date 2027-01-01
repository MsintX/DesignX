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
  document.querySelectorAll('.dx-floating-menu').forEach(node => node.remove());
  if (flyoutNode) { flyoutNode.remove(); flyoutNode = null; }
  if (tipNode) { tipNode.remove(); tipNode = null; }
  window.MsintXUI?.ClosePopups();
}
function openMenu(anchor, items, choose, options = {}) {
  hideFloating();
  const r = anchor.getBoundingClientRect();
  const menu = document.createElement('div');
  const isCombo = options.alignSelected === true;
  const selectedIndex = Math.max(0, Math.min(Number(options.selectedIndex) || 0, items.length - 1));
  menu.className = 'fluent-MenuFlyout dx-floating-menu' + (isCombo ? ' dx-combo-menu' : '');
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
  menu.innerHTML = items.map((item, i) => '<div role="option" aria-selected="' + (isCombo && i === selectedIndex) + '" class="fluent-MenuFlyout__item' + (isCombo && i === selectedIndex ? ' dx-combo-menu__selected' : '') + '" data-selected="' + (isCombo && i === selectedIndex) + '" data-menu-choice="' + i + '">' + esc(item) + '</div>').join('');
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
function openFlyout(anchor, isTip) {
  hideFloating();
  const r = anchor.getBoundingClientRect();
  const node = document.createElement('div');
  if (isTip) {
    node.className = 'fluent-TeachingTip';
    node.innerHTML = '<div class="fluent-TeachingTip__title">Title</div><div class="fluent-TeachingTip__content">This is a teaching tip that guides the user.</div><div class="fluent-TeachingTip__actions"><button class="fluent-Button fluent-PrimaryButton" data-floating-close>Got it</button><button class="fluent-Button" data-floating-close>Close</button></div>';
    node.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px';
    node.style.top = Math.min(r.bottom + 8, innerHeight - 160) + 'px';
    tipNode = node;
  } else {
    node.className = 'fluent-Flyout fluent-Flyout--dropdown';
    node.innerHTML = '<div class="fluent-Flyout__title">Flyout</div><div class="fluent-Flyout__content">Flyout content goes here.</div>';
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
  for (let i = 0; i < firstDay; i++) cells += '<button type="button" class="fluent-CalendarDatePicker__day" data-empty="true" disabled></button>';
  for (let d = 1; d <= daysInMonth; d++) {
    const chosen = selectedDate.getFullYear() === y && selectedDate.getMonth() === m && selectedDate.getDate() === d;
    const isToday = today.getFullYear() === y && today.getMonth() === m && today.getDate() === d;
    cells += '<button type="button" class="fluent-CalendarDatePicker__day" data-date-day="' + d + '" data-selected="' + chosen + '" data-today="' + isToday + '">' + d + '</button>';
  }
  let total = firstDay + daysInMonth;
  while (total % 7 !== 0) { cells += '<button type="button" class="fluent-CalendarDatePicker__day" data-empty="true" disabled></button>'; total++; }

  closeCalendarPopup();
  anchor.dataset.open = 'true';
  const popup = document.createElement('div');
  popup.className = 'fluent-CalendarDatePicker__popup dx-floating-menu';
  popup.dataset.calendarPopup = 'true';
  popup.innerHTML =
    '<div class="fluent-CalendarDatePicker__header">' +
      '<div style="display:flex;gap:2px">' +
        '<button type="button" class="fluent-CalendarDatePicker__nav" title="' + (language === 'en-US' ? 'Previous year' : '上一年') + '" data-cal-nav="-12">«</button>' +
        '<button type="button" class="fluent-CalendarDatePicker__nav" title="' + (language === 'en-US' ? 'Previous month' : '上一月') + '" data-cal-nav="-1">‹</button>' +
      '</div>' +
      '<span class="fluent-CalendarDatePicker__title">' + (language === 'en-US' ? ['January','February','March','April','May','June','July','August','September','October','November','December'][m] + ' ' + y : y + ' 年 ' + (m + 1) + ' 月') + '</span>' +
      '<div style="display:flex;gap:2px">' +
        '<button type="button" class="fluent-CalendarDatePicker__nav" title="' + (language === 'en-US' ? 'Next month' : '下一月') + '" data-cal-nav="1">›</button>' +
        '<button type="button" class="fluent-CalendarDatePicker__nav" title="' + (language === 'en-US' ? 'Next year' : '下一年') + '" data-cal-nav="12">»</button>' +
      '</div>' +
    '</div>' +
    '<div class="fluent-CalendarDatePicker__week">' + (language === 'en-US' ? ['Su','Mo','Tu','We','Th','Fr','Sa'] : ['日','一','二','三','四','五','六']).map(x => '<span>' + x + '</span>').join('') + '</div>' +
    '<div class="fluent-CalendarDatePicker__grid">' + cells + '</div>';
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
      const label = anchor.querySelector('.fluent-CalendarDatePicker__text');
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
  if (event.target.closest('.fluent-Flyout, .fluent-TeachingTip')) return;
  if (event.target.closest('[data-open-flyout], [data-open-tip]')) return;
  hideFloating();
});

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
  const nav = document.querySelector('.gallery-nav');
  if (nav) { nav.dataset.narrow = String(narrow); if (!narrow) { nav.dataset.open = 'false'; document.querySelector('[data-nav-scrim]').hidden = true; } }
  positionNavIndicator();
  positionPivotIndicator();
});
window.addEventListener('scroll', positionNavIndicator, true);

applyThemeColor(themeColor);
applyMica();
shell();
