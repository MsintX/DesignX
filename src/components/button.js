const chevron = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3.5 6 4.5 4 4.5-4" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function button(className, text, extra = '') {
  return `<button type="button" class="f-btn ${className}" ${extra}>${text}</button>`;
}

function section(title, description, content) {
  return `<section class="dx-demo-section"><div class="dx-demo-section__heading"><h2>${title}</h2><p>${description}</p></div><div class="dx-demo-row">${content}</div></section>`;
}

export function renderButtonGallery(root) {
  root.innerHTML = [
    section('Push buttons', 'Standard, primary, transparent and hyperlink buttons.', [
      button('', 'PushButton'),
      button('f-btn--primary', 'PrimaryPushButton'),
      button('f-btn--transparent', 'TransparentPushButton'),
      button('f-btn--hyperlink', 'HyperlinkButton'),
      button('', 'Disabled', 'disabled')
    ].join('')),
    section('Tool buttons', 'Compact icon-oriented button variants.', [
      button('f-btn--tool', '<span aria-hidden="true">＋</span>', 'aria-label="Add"'),
      button('f-btn--tool f-btn--primary', '<span aria-hidden="true">✓</span>', 'aria-label="Confirm"'),
      button('f-btn--tool f-btn--transparent', '<span aria-hidden="true">⋯</span>', 'aria-label="More"'),
      button('f-btn--tool', '⚙', 'disabled aria-label="Settings"')
    ].join('')),
    section('Toggle buttons', 'Click to switch between checked and unchecked states.', [
      button('f-btn--toggle', 'ToggleButton', 'data-toggle'),
      button('f-btn--tool f-btn--toggle', '☆', 'data-toggle aria-label="Favorite"'),
      button('f-btn--pill', 'PillPushButton', 'data-toggle'),
      button('f-btn--pill f-btn--tool', '♥', 'data-toggle aria-label="Like"')
    ].join('')),
    section('Drop-down buttons', 'Buttons with a trailing chevron.', [
      button('f-btn--dropdown', `DropDownPushButton<span class="f-btn__chevron">${chevron}</span>`),
      button('f-btn--tool f-btn--dropdown', `⋯<span class="f-btn__chevron">${chevron}</span>`, 'aria-label="Tool menu"')
    ].join('')),
    section('Split buttons', 'A primary action paired with a menu button.', [
      `<div class="f-split"><button type="button" class="f-btn f-btn--split-main">SplitButton</button><button type="button" class="f-btn f-btn--split-caret" aria-label="More actions" aria-expanded="false">${chevron}</button><div class="dx-split-menu" hidden><button type="button">Option 1</button><button type="button">Option 2</button><button type="button">Option 3</button></div></div>`,
      `<div class="f-split"><button type="button" class="f-btn f-btn--tool f-btn--split-main" aria-label="Tool action">＋</button><button type="button" class="f-btn f-btn--tool f-btn--split-caret" aria-label="More actions" aria-expanded="false">${chevron}</button><div class="dx-split-menu" hidden><button type="button">New</button><button type="button">Open</button></div></div>`
    ].join(''))
  ].join('');

  root.addEventListener('click', event => {
    const toggle = event.target.closest('[data-toggle]');
    if (toggle) {
      const checked = toggle.dataset.checked !== 'true';
      toggle.dataset.checked = String(checked);
      toggle.setAttribute('aria-pressed', String(checked));
    }

    const caret = event.target.closest('.f-split-caret, .f-btn--split-caret');
    if (caret) {
      const split = caret.closest('.f-split');
      const menu = split.querySelector('.dx-split-menu');
      const opening = menu.hidden;
      root.querySelectorAll('.dx-split-menu').forEach(item => { item.hidden = true; });
      root.querySelectorAll('.f-btn--split-caret').forEach(item => item.setAttribute('aria-expanded', 'false'));
      menu.hidden = !opening;
      caret.setAttribute('aria-expanded', String(opening));
    }

    const option = event.target.closest('.dx-split-menu button');
    if (option) {
      const split = option.closest('.f-split');
      split.querySelector('.dx-split-menu').hidden = true;
      split.querySelector('.f-btn--split-caret').setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', event => {
    if (!root.contains(event.target)) {
      root.querySelectorAll('.dx-split-menu').forEach(menu => { menu.hidden = true; });
      root.querySelectorAll('.f-btn--split-caret').forEach(item => item.setAttribute('aria-expanded', 'false'));
    }
  });
}
