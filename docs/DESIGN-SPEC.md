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
- 非按钮控件的边框细且低对比度；Focus 使用当前强调色形成清晰焦点指示。
- Focus 使用当前强调色形成清晰焦点指示。
- **Modern Acrylic 是窗口级材质**：目标效果是透过应用窗口，模糊并显露窗口后方的桌面或其他窗口内容，而不是只模糊网页内部的相邻元素。
- Acrylic 表面使用半透明着色层、背景模糊与饱和度增强；不同层级可调整材质浓度和模糊强度。
- Acrylic 应用于应用窗口背景及需要呈现玻璃质感的界面层；按钮不使用 Acrylic，采用独立的色块与层级表现。
- 窗口失去焦点时关闭透明与模糊，退化为不透明表面；重新获得焦点后恢复 Acrylic。

### Browser Preview Limitation

标准网页的 `backdrop-filter` 只能采样网页渲染上下文中的背景，不能读取浏览器窗口外的桌面壁纸或其他应用窗口。Gallery 使用页面背景作为视觉模拟。若要获得真正的窗口外 Acrylic，运行环境必须由浏览器或原生宿主提供窗口级透明与背景采样能力；网页 CSS 本身无法实现。

### Tactile Controls

所有交互控件共享与按钮一致的新拟态视觉语言，但根据操作语义区分外凸和内凹：

- 按钮、图标按钮、菜单触发器与导航项：默认外凸，使用柔和的左上亮阴影和右下暗阴影。
- 文本框、选择框等输入区域：默认内凹，使用内侧明暗阴影，表现为嵌入表面。
- 复选框：独立的微凸方形表面；选中时使用强调色并显示勾选标记。
- 开关：内凹轨道与外凸滑块；开启时轨道切换为强调色。
- Hover 只叠加轻微遮罩，不改变控件的基础高度或立体层级；Pressed 可切换为内凹阴影。
- 控件不使用常规描边，键盘焦点通过强调色焦点环保持可见。

### Buttons

- 按钮采用**无边框色块**，不绘制常规描边。
- 默认状态始终具有轻微的新拟态凸起效果：通过表面左上方的柔和亮部阴影与右下方的柔和暗部阴影形成体积感。
- 凸起是按钮的静态基础外观，不依赖 Hover、选中或焦点状态；Hover 只叠加轻微遮罩，不改变按钮高度或凸起强度。
- Pressed 可将外凸阴影切换为柔和的内凹阴影，表达按压反馈；松开后恢复默认凸起。
- 主要按钮使用强调色色块，同样保留克制的立体层次。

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
