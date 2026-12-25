# DesignX

**Delicate Design X**（代号：DesignX）是一套面向 Web 应用的设计语言。

> 属于你的下一代 Web 设计语言。

DesignX 全面采用 Fluent Design 作为视觉与交互方向，参考 Fluent 2、Windows 11 与 WinUI Gallery，目标是提供一致、清晰且接近原生 Windows 应用的 Web 体验。

## 当前方向

- **平台**：Web
- **视觉风格**：Fluent Design
- **参考**：Fluent 2、Windows 11、WinUI Gallery
- **圆角**：所有界面元素统一 1px
- **材质**：按场景使用 Acrylic 与不透明层级表面
- **控件**：标准 Fluent 填充、描边、状态遮罩与焦点反馈
- **默认主题**：Dark
- **可选主题**：Light
- **强调色**：默认 Windows Blue，允许自定义
- **图标**：Fluent System Icons
- **字体**：Segoe UI Variable / Segoe UI，中文回退到 Microsoft YaHei UI
- **动效**：自然、快速、克制，尊重 `prefers-reduced-motion`

## 项目结构

- `docs/`：设计规范与架构说明
- `tokens/`：Design Tokens
- `gallery/`：可交互的视觉预览页

## 预览

直接用浏览器打开 `gallery/index.html` 即可查看当前设计草案。当前 Gallery 是视觉实验场，不代表最终组件 API。

## 状态

项目处于早期设计阶段。视觉规范、组件行为与 API 会随着实际预览和反馈逐步调整。


## Fluent component coverage

The Gallery currently previews button variants, text inputs, checkboxes, radio buttons, switches, sliders, combo boxes, date/time inputs, dialogs, menus, navigation tabs, cards, collection views, progress indicators, InfoBars, badges and scrollbars.

Visual and interaction patterns are based on [react-fluent](https://github.com/zhouchentao666/react-fluent), with DesignX's framework-independent implementation and a strict 1px corner-radius rule.
