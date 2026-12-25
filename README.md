# DesignX

**Delicate Design X** 是一套以 Fluent Design 为基础的 Web 界面设计语言与控件展示项目。

当前 Gallery 已迁移为原生 **HTML + CSS + JavaScript**，不使用 React、TypeScript、Vite 或运行时框架。

## Gallery

- 按钮：PushButton、Primary、ToolButton、Transparent、Hyperlink、Toggle、Pill、DropDown、SplitButton
- 基础输入：CheckBox、ComboBox、EditableComboBox、RadioButton、Slider、SwitchButton、DatePicker
- 文本：LineEdit、PasswordLineEdit、TextEdit、SpinBox、HyperlinkLabel
- 状态：ProgressBar、ProgressRing、InfoBar、InfoBadge、DotInfoBadge、ToolTip
- 导航：Pivot、Segmented、BreadcrumbBar、TabView
- 集合：Card、HeaderCard、ListView、TableView、TreeView、FlipView、ImageLabel
- 对话框：MessageBox、Flyout、TeachingTip
- 设置：浅色/深色主题、主题色与自定义强调色

所有矩形控件、卡片、菜单和弹出层的 CSS 圆角均为 **1px**。原 Fluent 控件状态、颜色、层级、尺寸和动效样式由 `src/fluent/fluent.css` 提供；原生页面结构与交互分别位于 `src/gallery.js` 和 `src/main.js`。

## 本地预览

无需安装依赖。使用任意静态 HTTP 服务器打开仓库根目录即可，例如：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 上游来源与许可

Fluent 控件视觉样式、图标集合及组件设计参考 [zhouchentao666/react-fluent](https://github.com/zhouchentao666/react-fluent)。原项目采用 Apache License 2.0；本仓库保留其许可证及归属说明。

图标图库中的 SVG 目前从上游仓库的 Raw 内容地址加载，因此浏览图标需要网络连接。
