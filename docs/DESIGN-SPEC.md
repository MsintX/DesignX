# DesignX — Fluent Visual Foundation

DesignX 全面采用 Fluent Design 作为视觉与交互方向，目标是提供接近 Windows App SDK / WinUI Gallery 的 Web 应用体验，而不是继续发展独立的新拟态视觉体系。

## 1. Design Principles

- **Clarity**：信息层级清晰，减少无意义装饰。
- **Consistency**：相同语义的控件共享尺寸、状态和行为。
- **Adaptability**：布局适应不同窗口尺寸与输入方式。
- **Accessibility**：保留键盘焦点可见性，并尊重减少动态效果设置。
- **Motion**：动效自然、快速且克制。

## 2. Fluent Visual Language

- 整体参考 Fluent 2、Windows 11 与 WinUI Gallery。
- 使用清晰的层级表面、细微分隔线、柔和阴影和系统化间距。
- 所有界面元素统一使用 1px 圆角，包括按钮、输入框、卡片、导航项、菜单、对话框与浮层。不得因组件类型改用更大的圆角或胶囊形边角。
- 不使用新拟态凸起/内凹阴影。虽然视觉与交互遵循 Fluent，但 DesignX 保留统一的 1px 圆角作为品牌识别规则。
- 不使用强制性的全局玻璃效果；根据层级与场景选择 Acrylic 或不透明表面。
- Acrylic 作为特定层级的材质，可使用半透明着色层、背景模糊与饱和度增强。
- 浏览器预览中的 `backdrop-filter` 只能模糊网页渲染上下文中的背景，不能读取浏览器窗口外的桌面或其他应用窗口。

## 3. Color and Theme

- 默认主题为 Dark，Light 为可选主题。
- 默认强调色为 Windows Blue（#0078D4），支持通过 CSS Custom Properties 自定义。
- 交互状态使用独立的 Subtle Fill / Control Fill 表达，不以夸张的颜色变化破坏层级。
- 深浅主题分别定义背景、层级表面、控件填充、描边、文字和阴影。

## 4. Typography

优先使用 Segoe UI Variable / Segoe UI，中文回退到 Microsoft YaHei UI / Microsoft YaHei。正文保持清晰易读，标题通过字号、字重与间距建立层级。

## 5. Controls

参考 `zhouchentao666/react-fluent` 的组件覆盖范围、状态处理和动效细节；仅借鉴设计思路，不直接继承其圆角数值。DesignX 所有角部半径固定为 1px。

- 按钮：标准按钮使用控件填充与细描边；主要按钮使用强调色填充；低强调按钮使用透明表面。
- 输入框：使用清晰的控件填充、底部描边和聚焦强调色边框。
- 复选框：方形控件，选中时使用强调色填充与勾选标记。
- 开关：胶囊轨道与圆形滑块，开启时使用强调色。
- 导航项：默认透明，悬停与按下使用轻微 Subtle Fill，当前项使用选中表面与强调色指示条。
- 卡片：使用层级表面、细边框与克制阴影。
- 控件必须定义 Default、Hover、Pressed、Focus、Disabled 状态。

## 6. Motion

采用自然、快速、克制的动效。建议缓动曲线：`cubic-bezier(0.1, 0.9, 0.2, 1)`。动效应尊重 `prefers-reduced-motion: reduce`。

## 7. Icons

使用 Fluent System Icons。默认使用 Regular；选中或激活状态可使用 Filled。

## 8. Density and Layout

采用接近 WinUI Gallery 的标准密度。通过清晰的导航分组、内容标题、卡片网格和留白组织页面。

## 9. Open Decisions

- 完整组件清单与尺寸规范
- 组件 Attribute / Property 命名与同步规则
- 自定义事件的详细契约
- Shadow DOM 的逐组件采用范围
- 最终 Design Tokens 数值


## 10. Reference Component Coverage

The initial component catalogue follows the component families demonstrated by [react-fluent](https://github.com/zhouchentao666/react-fluent): button variants, text inputs, selection controls, date/time inputs, navigation, menus, dialogs, flyouts, cards, collection views, progress indicators, status messages, badges, tooltips and scrollbars.

DesignX initially mirrors the reference appearance and interaction patterns as closely as practical, while retaining its framework-independent implementation. All corner radii are intentionally overridden to **1px**. Circular indicators (such as radio dots and progress rings) remain circular by shape, not by rounded-corner tokens.

Reference project: `zhouchentao666/react-fluent`, licensed under Apache License 2.0. DesignX's adaptations are independently implemented for its static Web Gallery.
