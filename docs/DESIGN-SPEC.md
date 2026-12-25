# DesignX — Visual Foundation

本文档记录当前已确定的视觉方向。具体数值属于初始草案，可在 Gallery 中验证后调整。

## 1. Design Principles

- **Clarity**：信息层级清晰，避免无意义装饰。
- **Lightness**：使用克制的边框、留白与表面层级。
- **Consistency**：相同语义的控件共享尺寸、状态和动效规则。
- **Responsiveness**：交互反馈及时，布局适应不同视口。
- **Accessibility**：保留键盘焦点可见性，并尊重减少动态效果设置。

## 2. Visual Language

DesignX 参考 Fluent / Windows 11，但不以复刻 WinUI 3 为目标。控件应有明确、克制的原生感。

- 圆角基准为 **1px**，不使用大圆角胶囊式控件。
- 边框细且低对比度；Hover 时提高边框对比度。
- Focus 使用当前强调色形成清晰焦点指示。
- **Modern Acrylic 是全局材质**：应用背景、导航区域、卡片、按钮、输入框、选择器及其他控件均使用亚克力表面。
- 亚克力应由半透明表面、背景模糊和细微边框共同构成；不同层级可使用不同透明度与模糊强度。
- 当浏览器窗口或标签页失去焦点时，所有亚克力表面退化为不透明表面，避免非活动状态继续消耗模糊效果。
- 不再将亚克力限制为导航浮层、Context Menu、Dialog、Popover 等悬浮界面。

## 3. Color and Theme

- **默认主题：Dark**。Light 作为可选主题。
- 默认强调色：Windows Blue（#0078D4）。
- 支持通过 CSS Custom Properties 覆盖强调色。
- 组件状态通过独立 Overlay 表达，不直接破坏基础表面色。

初始状态遮罩建议值：

| State | Light | Dark |
|---|---|---|
| Hover | black 4% | white 5% |
| Pressed | black 8% | white 9% |

## 4. Typography

优先使用 Segoe UI，中文环境回退到 Microsoft YaHei UI / Microsoft YaHei。正文保持易读，标题通过字重和间距建立层级，不依赖夸张字号。

## 5. Motion

采用 Natural Motion：先快后慢、位移克制、透明度与位移自然结合，不使用夸张弹跳。

建议缓动曲线：`cubic-bezier(0.1, 0.9, 0.2, 1)`。

初始时长参考：Hover 120ms、Button Press 100ms、Tooltip 180ms、Popover 220ms、Dialog 260ms、页面切换 300ms。应为 `prefers-reduced-motion: reduce` 提供静态或弱动效回退。

## 6. Icons

使用 Fluent System Icons。默认使用 Regular；选中或激活状态可使用 Filled。

## 7. Density

采用标准密度，以 WinUI 3 默认控件尺寸作为参考起点。控件尺寸和间距仍需通过 Gallery 验证。

## 8. Interaction States

所有可交互控件应定义 Default、Hover、Pressed、Focus、Disabled 状态。Hover / Pressed 使用独立遮罩层叠加，避免改变控件原始背景色导致状态逻辑不一致。失焦时仅关闭 Acrylic 材质效果，不应移除内容、边框或可访问性状态。

## 9. Open Decisions

以下内容尚未冻结：

- 完整组件清单与每个组件的尺寸规范
- 组件 Attribute / Property 命名与同步规则
- 自定义事件的详细契约
- Shadow DOM 的逐组件采用范围
- 最终 Design Tokens 数值
