# DesignX

**DesignX — Fluent Design for the Web**

DesignX 是一套面向原生 Web 的 Fluent Design 组件与交互展示项目。视觉规范和组件样式以 [zhouchentao666/react-fluent](https://github.com/zhouchentao666/react-fluent) 为上游参考，并将其 React + TypeScript 实现迁移为原生 HTML、CSS 与 JavaScript。

## 定位

- 纯网页实现：不使用 React、TypeScript、JSX、Vite 或运行时 UI 框架。
- Fluent 视觉：组件样式、颜色、状态、尺寸、阴影和动效以 React-Fluent 为基准。
- 原生交互：使用 DOM API 实现组件行为与 Gallery 页面。
- 主题系统：支持 Light / Dark、主题色和 HSV 衍生色。
- 图标：使用上游 Fluent 图标集合；图标资源当前通过上游 Raw 地址加载，需要网络连接。

## Gallery

- 按钮：PushButton、PrimaryPushButton、ToolButton、PrimaryToolButton、Transparent、Hyperlink、Toggle、Pill、DropDown、SplitButton
- 输入：LineEdit、CheckBox、RadioButton、SwitchButton、Slider、ComboBox、DatePicker、SpinBox
- 导航：Nav、Pivot、Menu、Flyout、TabView、Segmented、BreadcrumbBar
- 信息展示：Card、Label、InfoBar、Progress、ProgressRing、InfoBadge、ToolTip
- 集合视图：CollectionView、ListView、TableView、TreeView、FlipView、ImageLabel
- 对话框：ContentDialog、MessageBox、Flyout、TeachingTip
- 设置：浅色/深色主题、主题色与自定义强调色
- 图标：Fluent Icons 图标库

## ContentDialog 动画例外

ContentDialog 的动画继续沿用 DesignX 原有实现，不随上游 Dialog 动画迁移：
- 遮罩使用原有的白色半透明过渡。
- 对话框保留原有的缩放与透明度过渡。
- 打开和关闭方向、时长、缓动曲线均保持原样。

相关动画由 `src/native-gallery.css` 覆盖，迁移上游 `fluent.css` 时保留 DesignX 原有 Dialog 样式段。

## 本地预览

无需安装依赖。使用任意静态 HTTP 服务器打开仓库根目录：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 上游来源与许可

DesignX 的 Fluent 组件样式、组件设计和图标集合参考 [zhouchentao666/react-fluent](https://github.com/zhouchentao666/react-fluent)。上游采用 Apache License 2.0。仓库保留 LICENSE 与 NOTICE 归属文件。DesignX 的原生 JavaScript 迁移实现及 ContentDialog 动画例外由本仓库维护。
