function localizePage(html, language) {
  if (language !== 'en-US') return html;
  const translations = [
    ['源代码', 'Source code'],
    ['西宫硝子 😊', 'Shoko Nishimiya 😊'],
    ['西宫硝子', 'Shoko Nishimiya'],
    ['硝子酱 😘', 'Shoko-chan 😘'],
    ['react-fluent — 按钮 / 复选框 / 下拉框 / 滑块 / 开关', 'react-fluent — Buttons / CheckBoxes / ComboBoxes / Sliders / Switches'],
    ['react-fluent — 单行 / 密码 / 多行 / 数字 输入', 'react-fluent — Single-line / Password / Multi-line / Number Inputs'],
    ['react-fluent — 进度条 / 进度环 / 提示条 / 徽标 / 工具提示', 'react-fluent — Progress Bars / Progress Rings / Info Bars / Badges / ToolTips'],
    ['react-fluent — 选项卡 / 分段 / 面包屑 / 多页签', 'react-fluent — Tabs / Segmented Controls / Breadcrumbs / Pivot'],
    ['react-fluent — 卡片 / 列表 / 表格 / 树 / 翻页 / 图片', 'react-fluent — Cards / Lists / Tables / Trees / FlipView / Images'],
    ['基本信息', 'Basic information'],
    ['NeoOCR 是一款高效的 OCR 软件，支持数十种语言的文字识别。', 'NeoOCR is an efficient OCR tool that recognizes text in dozens of languages.'],
    ['react-fluent — 对话框 / 浮层 / 引导提示', 'react-fluent — Dialogs / Flyouts / Teaching Tips'],
    ['DesignX — 图标', 'DesignX — Icons']
  ];
  return translations.reduce((result, pair) => result.replaceAll(pair[0], pair[1]), html);
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const codeBlock = (title, value) => '<div class="f-example__source">' + '<button type="button" class="f-btn" data-source-code="' + escapeHtml(value) + '" data-source-title="' + escapeHtml(title) + '">源代码</button>' + '</div>';
const example = (title, demo, code) => '<article class="f-example"><div class="f-example__title">' + title + '</div><div class="f-example__frame">' + demo + '</div>' + codeBlock(title, code) + '</article>';
const section = (title, cards) => '<section class="g-section"><div class="g-section-title">' + title + '</div>' + cards.join('') + '</section>';
const page = (title, caption, body) => '<div class="g-page"><div class="g-page__title">' + title + '</div><div class="g-page__body f-scroll">' + body + '</div></div>';
const chevron = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4.5 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';
const button = (cls, label, attrs = '') => '<button type="button" class="f-btn ' + cls + '" ' + attrs + '>' + label + '</button>';
const searchSvg = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.5" stroke="currentColor" stroke-width="1.3"/><path d="m10.5 10.5 3.5 3.5" stroke="currentColor" stroke-width="1.3"/></svg>';
const sendSvg = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.2 14 8 2 12.8 4.2 8 2 3.2Zm2.2 4.3h5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const checkSvg = '<svg width="13" height="13" viewBox="0 0 13 13"><path d="m2 6.5 3 3 6-6" fill="none" stroke="white" stroke-width="1.5"/></svg>';

function basicPage() {
  const buttons = section('PushButton', [
    example('A simple button with text content', button('', 'Standard push button'), '<PushButton>Standard push button</PushButton>'),
    example('Accent style applied to push button', button('f-btn--primary', 'Accent style button'), '<PrimaryPushButton>Accent style button</PrimaryPushButton>'),
    example('A transparent push button', button('f-btn--transparent', searchSvg + 'Transparent'), '<TransparentPushButton icon={<SearchIcon />}>Transparent</TransparentPushButton>'),
    example('A hyperlink button that navigates to a URI', button('f-btn--hyperlink', 'GitHub'), '<HyperlinkButton>GitHub</HyperlinkButton>')
  ]);
  const tools = section('ToolButton', [
    example('A button with graphical content', button('f-btn--tool', searchSvg, 'aria-label="Search"'), '<ToolButton icon={<SearchIcon />} />'),
    example('Accent style applied to tool button', button('f-btn--tool f-btn--primary', sendSvg, 'aria-label="Send"'), '<PrimaryToolButton icon={<SendIcon />} />'),
    example('A transparent tool button', button('f-btn--tool f-btn--transparent', searchSvg, 'aria-label="Search"'), '<TransparentToolButton icon={<SearchIcon />} />'),
    example('A toggle tool button', button('f-btn--tool f-btn--toggle', sendSvg, 'data-toggle aria-pressed="false"'), '<ToggleToolButton icon={<SendIcon />} />')
  ]);
  const toggles = section('Toggle / Pill', [
    example('A simple toggle push button', button('f-btn--toggle', 'Start practicing', 'data-toggle aria-pressed="false"'), '<ToggleButton>Start practicing</ToggleButton>'),
    example('Pill push button', button('f-btn--pill', 'Tag', 'data-toggle aria-pressed="false"'), '<PillPushButton>Tag</PillPushButton>'),
    example('Pill tool button', button('f-btn--pill f-btn--tool', searchSvg, 'data-toggle aria-label="Search" aria-pressed="false"'), '<PillToolButton icon={<SearchIcon />} />')
  ]);
  const split = section('ComboBox', [
    example('A ComboBox for common actions', '<div class="f-combo" data-combo data-items="Item1|Item2"><span>Item1</span><span class="f-combo__chevron">' + chevron + '</span></div>', '<ComboBox items={["Item1", "Item2"]} />'),
    example('A ComboBox for sending options', '<div class="f-combo" data-combo data-items="Item1|Item2"><span>Item1</span><span class="f-combo__chevron">' + chevron + '</span></div>', '<ComboBox items={["Item1", "Item2"]} />'),
    example('A ComboBox for character selection', '<div class="f-combo" data-combo data-items="Item1|Item2"><span>Item1</span><span class="f-combo__chevron">' + chevron + '</span></div>', '<ComboBox items={["Item1", "Item2"]} />'),
    example('A ComboBox for performance modes', '<div class="f-combo" data-combo data-items="Item1|Item2"><span>Item1</span><span class="f-combo__chevron">' + chevron + '</span></div>', '<ComboBox items={["Item1", "Item2"]} />')
  ]);
  const checks = section('CheckBox', [
    example('A 2-state CheckBox', '<label class="f-checkbox" data-checked="false" data-checkbox><span class="f-checkbox__box">' + checkSvg + '</span><span>Two-state CheckBox</span></label>', '<CheckBox text="Two-state CheckBox" />'),
    example('A 3-state CheckBox', '<label class="f-checkbox" data-checked="false" data-tristate data-checkbox><span class="f-checkbox__box"><svg viewBox="0 0 13 13" width="13" height="13"><path d="M2 6.5h9" stroke="white" stroke-width="1.5"/></svg></span><span>Three-state CheckBox</span></label>', '<CheckBox text="Three-state CheckBox" tristate />')
  ]);
  const combos = section('ComboBox', [
    example('A ComboBox with items', '<div class="f-combo" data-combo data-items="Item1|Item2"><span>Item1</span><span class="f-combo__chevron">' + chevron + '</span></div>', '<ComboBox items={["Item1", "Item2"]} />'),
    example('An editable ComboBox', '<div class="f-combo" data-combo data-editable data-items="Item1|Item2"><input class="f-lineedit f-combo__input" placeholder="Choose your stand"><span class="f-combo__chevron">' + chevron + '</span></div>', '<EditableComboBox items={["Item1", "Item2"]} placeholder="Choose your stand" />')
  ]);
  const radios = section('RadioButton', [
    example('A group of RadioButton controls', '<div class="dx-stack"><label class="f-radio" data-radio data-group="stand" data-checked="true"><span class="f-radio__indicator"></span>Star Platinum</label><label class="f-radio" data-radio data-group="stand" data-checked="false"><span class="f-radio__indicator"></span>Crazy Diamond</label><label class="f-radio" data-radio data-group="stand" data-checked="false"><span class="f-radio__indicator"></span>Soft and Wet</label></div>', '<RadioButton text="Star Platinum" />\\n<RadioButton text="Crazy Diamond" />\\n<RadioButton text="Soft and Wet" />')
  ]);
  const slider = section('Slider', [
    example('A simple horizontal slider', '<div class="f-slider" data-slider><div class="f-slider__groove"></div><div class="f-slider__passed" style="width:30%"></div><div class="f-slider__handle" style="left:30%"></div><input type="range" min="0" max="100" value="30" aria-label="Slider"></div>', '<Slider defaultValue={30} />')
  ]);
  const sw = section('SwitchButton', [
    example('A simple switch button', '<div class="f-switch" data-switch data-checked="true" role="switch" aria-checked="true" tabindex="0"><span class="f-switch__indicator"><span class="f-switch__slider"></span></span></div>', '<SwitchButton defaultChecked />')
  ]);
  const date = section('DatePicker', [
    example('A calendar based date picker', '<div class="f-datepicker" data-datepicker data-date="2026-07-30"><button type="button" class="f-datepicker__field" data-open="false"><span class="f-datepicker__text">2026-07-30</span><svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2.5" y="3.5" width="11" height="10" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M2.5 6.5h11M5.5 2v2M10.5 2v2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg></button></div>', '<DatePicker defaultValue={new Date(2026, 6, 30)} />')
  ]);
  return page('Basic input', 'react-fluent — 按钮 / 复选框 / 下拉框 / 滑块 / 开关', buttons + tools + toggles + split + checks + combos + radios + slider + sw + date);
}

function textPage() {
  return page('Text', 'react-fluent — 单行 / 密码 / 多行 / 数字 输入',
    section('LineEdit', [
      example('A single-line plain text field', '<span class="f-lineedit-wrap"><input class="f-lineedit" placeholder="PlaceHolder"></span>', '<LineEdit placeholder="PlaceHolder" />'),
      example('A control for entering passwords', '<span class="f-lineedit-wrap f-lineedit-wrap--password" data-password><input class="f-lineedit" type="password" placeholder="Enter password"><button type="button" class="f-lineedit__toggle" data-password-toggle aria-label="Show password">◉</button></span>', '<PasswordLineEdit placeholder="Enter password" />')
    ]) +
    section('TextEdit', [example('A rich text editing control', '<textarea class="f-textedit" rows="4">TextLine1\\nTextLine2\\nTextLine3</textarea>', '<TextEdit defaultValue={"TextLine1\\nTextLine2\\nTextLine3"} />')]) +
    section('SpinBox', [example('A text control used for numeric input', '<div class="f-spinbox"><input class="f-lineedit" type="number" value="3" min="-9999" max="9999"><div class="f-spinbox__btns"><button class="f-spinbox__btn" data-spin="1">▲</button><button class="f-spinbox__btn" data-spin="-1">▼</button></div></div>', '<SpinBox defaultValue={3} />')]) +
    section('HyperlinkLabel', [example('A hyperlink to an external URI', '<a class="f-hyperlink-label" href="https://github.com/MsintX" target="_blank" rel="noreferrer">MsintX&#39;s Github</a>', '<HyperlinkLabel url="https://github.com/MsintX">MsintX&apos;s Github</HyperlinkLabel>')])
  );
}

function statusPage() {
  return page('Status & info', 'react-fluent — 进度条 / 进度环 / 提示条 / 徽标 / 工具提示',
    section('ProgressBar', [
      example('Shows the progress on a task', '<div class="f-progress" style="width:200px"><div class="f-progress__track"></div><div class="f-progress__bar" style="width:60%"></div></div>', '<ProgressBar value={60} />'),
      example('An indeterminate progress bar', '<div class="f-progress f-progress--indeterminate" style="width:200px"><div class="f-progress__short"></div><div class="f-progress__long"></div></div>', '<IndeterminateProgressBar />')
    ]) +
    section('ProgressRing', [
      example('A circular progress indicator', '<div class="dx-ring-wrap"><svg width="100" height="100" viewBox="0 0 100 100" style="transform:rotate(-90deg)"><circle cx="50" cy="50" r="47" fill="none" stroke="rgba(0,0,0,.13)" stroke-width="6"/><circle cx="50" cy="50" r="47" fill="none" stroke="var(--theme-primary)" stroke-width="6" stroke-linecap="round" stroke-dasharray="207 295"/></svg><span>70%</span></div>', '<ProgressRing value={70} showText />'),
      example('An indeterminate progress ring', '<svg width="80" height="80" viewBox="0 0 80 80" class="dx-indeterminate-ring"><circle cx="40" cy="40" r="35" fill="none" stroke="var(--theme-primary)" stroke-width="6" stroke-linecap="round" stroke-dasharray="95 220"/></svg>', '<IndeterminateProgressRing />')
    ]) +
    section('InfoBar', [
      example('An inline message for app-wide status', '<div class="dx-stack dx-full"><div class="f-infobar f-infobar--enter" data-type="info"><span class="f-infobar__icon">ⓘ</span><b class="f-infobar__title">Title</b><span class="f-infobar__content">This is an info bar</span><button class="f-infobar__close" data-infobar-close>×</button></div><div class="f-infobar f-infobar--enter" data-type="success"><span class="f-infobar__icon">✓</span><b class="f-infobar__title">Done</b><span class="f-infobar__content">Operation completed successfully</span><button class="f-infobar__close" data-infobar-close>×</button></div><div class="f-infobar f-infobar--enter" data-type="warning"><span class="f-infobar__icon">!</span><b class="f-infobar__title">Warning</b><span class="f-infobar__content">Something needs your attention</span><button class="f-infobar__close" data-infobar-close>×</button></div><div class="f-infobar f-infobar--enter" data-type="error"><span class="f-infobar__icon">×</span><b class="f-infobar__title">Error</b><span class="f-infobar__content">Operation failed</span><button class="f-infobar__close" data-infobar-close>×</button></div></div>', '<InfoBar type="info" title="Title" content="This is an info bar" duration={-1} />')
    ]) +
    section('InfoBadge', [
      example('A non-intrusive UI to display notifications', '<div class="dx-row"><span class="f-badge">9</span><span class="f-badge" data-level="success">99</span><span class="f-badge f-badge--dot" data-level="error"></span><span class="f-badge f-badge--dot" data-level="warning"></span></div>', '<InfoBadge value={9} />\\n<DotInfoBadge level="error" />')
    ]) +
    section('ToolTip', [
      example('Displays information for an element in a pop-up', '<span class="f-tooltip-anchor"><button class="f-btn">Hover me</button><span class="f-tooltip">This is a tooltip</span></span>', '<ToolTipWrapper tip="This is a tooltip"><PushButton>Hover me</PushButton></ToolTipWrapper>')
    ])
  );
}

function navigationPage() {
  return page('Navigation', 'react-fluent — 选项卡 / 分段 / 面包屑 / 多页签',
    section('Pivot', [example('Presents information from different sources in a tabbed view', '<div class="f-pivot" data-pivot><span class="f-pivot__indicator"></span><button class="f-pivot__item" data-selected="true">Song</button><button class="f-pivot__item">Album</button><button class="f-pivot__item">Artist</button></div><div class="dx-current-label" data-pivot-value>Song</div>', '<Pivot items={["Song", "Album", "Artist"]} />')]) +
    section('Segmented', [example('A segmented control with a sliding indicator', '<div class="f-segmented" data-segmented><span class="f-segmented__pill"></span><button class="f-segmented__item" data-selected="true">Song</button><button class="f-segmented__item">Album</button><button class="f-segmented__item">Artist</button></div>', '<Segmented items={["Song", "Album", "Artist"]} />')]) +
    section('BreadcrumbBar', [example('Shows the trail of navigation taken to the current location', '<div class="f-breadcrumb" data-breadcrumb><span class="f-breadcrumb__item">Home</span><span class="f-breadcrumb__sep">›</span><span class="f-breadcrumb__item">Library</span><span class="f-breadcrumb__sep">›</span><span class="f-breadcrumb__item" data-last="true">Music</span></div>', '<BreadcrumbBar items={["Home", "Library", "Music"]} />')]) +
    section('TabView', [example('Presents information from different sources in tabbed pages', '<div class="f-tabview" data-tabview><div class="f-tabview__tabs"><button class="f-tabview__tab" data-active="true">Tab 1</button><button class="f-tabview__tab">Tab 2</button><button class="f-tabview__tab">Tab 3</button></div><div class="f-tabview__body" data-tab-panel>Content of the first tab.</div><div class="f-tabview__body" data-tab-panel hidden>Content of the second tab.</div><div class="f-tabview__body" data-tab-panel hidden>Content of the third tab.</div></div>', '<TabView tabs={[{ name: "Tab 1", content: "Content 1" }, { name: "Tab 2", content: "Content 2" }]} />')])
  );
}

function viewPage() {
  return page('View', 'react-fluent — 卡片 / 列表 / 表格 / 树 / 翻页 / 图片',
    section('Card', [
      example('A clickable card', '<div class="f-card f-card--clickable" style="width:200px" tabindex="0"><div style="padding:16px"><b>Gallery</b><div class="dx-muted">react-fluent.com</div></div></div>', '<Card clickable>...</Card>'),
      example('An elevated card', '<div class="f-card f-card--elevated" style="width:168px;height:176px"></div>', '<Card elevated style={{ width: 168, height: 176 }} />'),
      example('A header card', '<div class="f-card" style="width:100%;max-width:600px"><div class="f-card__header">基本信息</div><div class="f-card__body">NeoOCR 是一款高效的 OCR 软件，支持数十种语言的文字识别。</div></div>', '<HeaderCard title="基本信息">...</HeaderCard>')
    ]) +
    section('ListView', [example('A control that presents a collection of items in a vertical list', '<div class="f-listview"><div class="f-listview__item"><span class="f-listview__icon">' + searchSvg + '</span><span class="f-listview__text"><b class="f-listview__title">Song 1</b><span class="f-listview__sub">Artist A</span></span></div><div class="f-listview__item"><span class="f-listview__text"><b class="f-listview__title">Song 2</b><span class="f-listview__sub">Artist B</span></span></div><div class="f-listview__item"><span class="f-listview__text"><b class="f-listview__title">Song 3</b><span class="f-listview__sub">Artist C</span></span></div></div>', '<ListView items={[{ title: "Song 1", subtitle: "Artist A" }, ...]} />')]) +
    section('TableView', [example('Displays a collection of data in rows and columns', '<div class="f-tableview"><table><thead><tr><th>Name</th><th>Age</th><th>City</th></tr></thead><tbody><tr><td>Alice</td><td>18</td><td>Shanghai</td></tr><tr><td>Bob</td><td>21</td><td>Beijing</td></tr><tr><td>Cindy</td><td>20</td><td>Guangzhou</td></tr></tbody></table></div>', '<TableView columns={["Name", "Age", "City"]} rows={...} />')]) +
    section('TreeView', [example('A hierarchical list with expanding and collapsing nodes', '<div class="f-tree"><div class="f-tree__item" data-tree-toggle><span class="f-tree__caret" data-open="false">▸</span><span class="f-tree__title">Music</span></div><div class="dx-tree-children" hidden><div class="f-tree__item" style="padding-left:30px"><span class="f-tree__title">Pop</span></div><div class="f-tree__item" style="padding-left:30px"><span class="f-tree__caret" data-open="false">▸</span><span class="f-tree__title">Rock</span></div></div><div class="f-tree__item" data-tree-toggle><span class="f-tree__caret" data-open="false">▸</span><span class="f-tree__title">Video</span></div><div class="dx-tree-children" hidden><div class="f-tree__item" style="padding-left:30px"><span class="f-tree__title">Movie</span></div><div class="f-tree__item" style="padding-left:30px"><span class="f-tree__title">Cartoon</span></div></div><div class="f-tree__item"><span class="f-tree__title">Picture</span></div></div>', '<TreeView data={[{ title: "Music", children: [...] }, ...]} />')]) +
    section('FlipView', [example('Presents a collection of items that the user can flip through', '<div class="f-flipview" data-flipview style="height:160px"><div class="f-flipview__stage"><div class="dx-flip-panel">1</div></div><button class="f-flipview__nav f-flipview__nav--prev" data-flip="-1">‹</button><button class="f-flipview__nav f-flipview__nav--next" data-flip="1">›</button><div class="f-flipview__dots"><button class="f-flipview__dot" data-flip-to="0" data-active="true"></button><button class="f-flipview__dot" data-flip-to="1"></button><button class="f-flipview__dot" data-flip-to="2"></button></div></div>', '<FlipView items={[...]} />')]) +
    section('ImageLabel', [example('Displays an image with 1px corners', '<div class="f-imagelabel" style="height:120px"><div class="f-imagelabel__ph">Cover</div></div>', '<ImageLabel text="Cover" height={120} />')])
  );
}

function dialogPage() {
  return page('Dialogs', 'react-fluent — 对话框 / 浮层 / 引导提示',
    section('MessageBox', [example('A message dialog with mask', '<button class="f-btn" data-open-dialog>Open dialog</button>', '<ContentDialog open={open} title="Title" content="This is a message dialog" />')]) +
    section('Flyout', [example('Shows contextual information and enables user interaction', '<span data-flyout-anchor><button class="f-btn" data-open-flyout>Show flyout</button></span>', '<Flyout open={show} type="dropdown">Flyout content</Flyout>')]) +
    section('TeachingTip', [example('A content-rich flyout for guiding users', '<span data-tip-anchor><button class="f-btn" data-open-tip>Show teaching tip</button></span>', '<TeachingTip title="Title" content="Helpful guidance message." />')])
  );
}

function iconPage(theme) {
  const suffix = 'black';
  return '<div class="g-page"><div class="g-page__title">Fluent Icons Library</div><div class="iconview"><div class="iconview__main f-scroll"><form class="iconview__search" data-icon-search-form><input class="f-lineedit" type="text" placeholder="Search icons" data-icon-search></form><div class="iconview__grid" data-icon-grid>' +
    FLUENT_ICON_NAMES.map((name) => '<button class="iconcard" data-icon-name="' + name + '" title="' + name + '"><img class="iconcard__icon" src="./src/icons/' + name + '_' + suffix + '.svg" alt="' + name + '" loading="lazy"><span class="iconcard__name">' + name + '</span></button>').join('') +
    '</div></div><aside class="iconinfo"><div class="iconinfo__name" data-icon-selected>' + FLUENT_ICON_NAMES[0] + '</div><img class="iconinfo__big" data-icon-preview src="./src/icons/' + FLUENT_ICON_NAMES[0] + '_' + suffix + '.svg" alt=""><div class="iconinfo__title">Icon name</div><div class="iconinfo__val" data-icon-name-value>' + FLUENT_ICON_NAMES[0] + '</div><div class="iconinfo__title">Enum member</div><div class="iconinfo__val" data-icon-enum>FluentIcon.' + FLUENT_ICON_NAMES[0] + '</div></aside></div></div>';
}

function settingCard(icon, title, content, control) {
  return '<div class="setcard"><span class="setcard__icon">' + icon + '</span><div class="setcard__text"><div class="setcard__title">' + title + '</div><div class="setcard__content">' + content + '</div></div><div class="setcard__control">' + control + '</div></div>';
}

function settingsPage(themeColor, language = 'zh-CN', micaEnabled = true) {
  const isEnglish = language === 'en-US';
  const colors = ['#009faa','#0078d4','#e7430a','#c42b1c','#8b00d4','#107c10'];
  const colorNames = isEnglish
    ? ['Teal','Blue','Orange','Red','Purple','Green']
    : ['青绿色','蓝色','橙色','红色','紫色','绿色'];
  const selectedIndex = Math.max(0, colors.findIndex(color => color.toLowerCase() === themeColor.toLowerCase()));
  const colorCombo = '<div class="f-combo" data-combo data-theme-color data-items="' + colorNames.join('|') + '" data-colors="' + colors.join('|') + '" data-selected-index="' + selectedIndex + '"><span>' + colorNames[selectedIndex] + '</span><span class="f-combo__chevron">' + chevron + '</span></div>';
  const languageItems = ['简体中文', 'English(US)'];
  const languageValue = isEnglish ? 'English(US)' : '简体中文';
  const languageCombo = '<div class="f-combo" data-combo data-language data-items="' + languageItems.join('|') + '" data-selected-index="' + (isEnglish ? 1 : 0) + '"><span>' + languageValue + '</span><span class="f-combo__chevron">' + chevron + '</span></div>';
  const labels = isEnglish ? {
    title:'Settings', group:'Personalization', mica:'Mica effect', micaDesc:'Apply a translucent effect to windows and surfaces',
    color:'Theme color', colorDesc:'Change the application accent color', language:'Language', languageDesc:'Choose the display language',
    about:'Fluent Web repository', help:'About Fluent Design System', helpDesc:'Learn about the Fluent Design System', aboutDesc:'View the Fluent Web source code on GitHub', open:'Open'
  } : {
    title:'设置', group:'个性化', mica:'云母效果', micaDesc:'为窗口和界面应用半透明效果',
    color:'主题颜色', colorDesc:'更改应用程序的主题颜色', language:'语言', languageDesc:'选择应用程序的显示语言',
    about:'Fluent Web 存储库', help:'关于Fluent Design System', helpDesc:'了解 Fluent Design System 设计体系', aboutDesc:'在 GitHub 上查看 Fluent Web 源代码', open:'打开'
  };
  const micaSwitch = '<div class="f-switch" data-switch data-setting="mica" data-checked="' + micaEnabled + '" role="switch" aria-checked="' + micaEnabled + '" tabindex="0"><span class="f-switch__indicator"><span class="f-switch__slider"></span></span></div>';
  return page('Fluent Web Gallery', labels.title,
    '<div class="setgroup"><div class="setgroup__title">' + labels.group + '</div><div class="setgroup__body">' +
    settingCard('◩',labels.mica,labels.micaDesc,micaSwitch) +
    settingCard('◉',labels.color,labels.colorDesc,colorCombo) +
    settingCard('文',labels.language,labels.languageDesc,languageCombo) +
    '</div></div><div class="setgroup"><div class="setgroup__title">' + labels.about + '</div><div class="setgroup__body">' +
    settingCard('ⓘ',labels.help,labels.helpDesc,button('',labels.open,'data-open-url="https://developer.microsoft.com/en-us/fluentui#/"')) +
    settingCard('<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.07c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06V22c0 .29.2.63.76.53A11.1 11.1 0 0 0 12 .9Z"/></svg>',labels.about,labels.aboutDesc,button('',labels.open,'data-open-url="https://github.com/MsintX/FluentWeb"')) +
    '</div></div>'
  );
}

function renderPage(key, theme, themeColor, language, micaEnabled) {
  let html;
  switch (key) {
    case 'basic': html = basicPage(); break;
    case 'text': html = textPage(); break;
    case 'status': html = statusPage(); break;
    case 'nav': html = navigationPage(); break;
    case 'view': html = viewPage(); break;
    case 'icons': html = iconPage(theme); break;
    case 'dialog': html = dialogPage(); break;
    case 'settings': html = settingsPage(themeColor, language, micaEnabled); break;
    default: html = basicPage(); break;
  }
  return localizePage(html, language);
}
