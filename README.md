# DesignX

**Delicate Design X**（代号：DesignX）是一套面向 Web 应用的设计语言。

> 属于你的下一代 Web 设计语言。

DesignX 以 Fluent / Windows 11 的设计理念为起点，采用独立的视觉与交互规范，而不是对 WinUI 3 的直接复刻。

## 当前方向

- **平台**：Web
- **视觉关键词**：现代、轻盈、流畅
- **基础风格**：接近 WinUI 3 的原生控件体验
- **圆角**：1px
- **材质**：窗口级 Modern Acrylic，透出窗口后方内容；失焦时退化为不透明表面（网页预览使用背景模拟）
- **按钮**：无边框色块，轻微凸起，以遮罩表达交互状态
- **默认主题**：Dark
- **可选主题**：Light
- **强调色**：默认 Windows Blue，允许自定义
- **图标**：Fluent System Icons
- **字体**：Segoe UI，中文回退到 Microsoft YaHei UI
- **动效**：Natural Motion，尊重 `prefers-reduced-motion`

## 项目结构

- `docs/`：设计规范与架构说明
- `tokens/`：Design Tokens
- `gallery/`：可交互的视觉预览页

## 预览

直接用浏览器打开 `gallery/index.html` 即可查看当前设计草案。当前 Gallery 是视觉实验场，不代表最终组件 API。

## 状态

项目处于早期设计阶段。视觉规范、组件行为与 API 会随着实际预览和反馈逐步调整。
