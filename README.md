> 本项目~~照抄~~参考了[另一个还原Fluent但使用了React、TS、JSX等的项目](https://github.com/zhouchentao666/react-fluent)，保留的部分包括但不限于排版布局和绝大部分控件的纯照抄css，但也改良了例如ContentDialog动画之类
# FluentWeb

`FluentWeb`是一个使用原生HTML/CSS/JavaScript部分还原Fluent Design的项目

## Gallery

- 按钮：PushButton、PrimaryPushButton、ToolButton、PrimaryToolButton、Transparent、Hyperlink、Toggle、Pill、DropDown、SplitButton
- 输入：LineEdit、CheckBox、RadioButton、SwitchButton、Slider、ComboBox、DatePicker、SpinBox
- 导航：Nav、Pivot、Menu、Flyout、TabView、Segmented、BreadcrumbBar
- 信息展示：Card、Label、InfoBar、Progress、ProgressRing、InfoBadge、ToolTip
- 集合视图：CollectionView、ListView、TableView、TreeView、FlipView、ImageLabel
- 对话框：ContentDialog、MessageBox、Flyout、TeachingTip
- 设置：浅色/深色主题、主题色与自定义强调色
- 图标：Fluent Icons 图标库

## 截图预览
![basic input](/src/readme/basicinput.png)  
<div align="center"><b>基础输入</b></div>  
  
<hr>
  
![content dialog](/src/readme/contentdialog.png)  
<div align="center"><b>打开Content Dialog</b></div>
  
## 本地使用
`Fluent Web`提供了`FluentHTML`文件夹用于快速本地使用，使用方法：
  - 确保计算机安装了git
  - 使用`git clone https://github.com/MsintX/FluentWeb.git`克隆此仓库
  - 进入项目根目录，复制`FluentHTML`文件夹
  - 进入你的html根目录，粘贴  
现在，打开你的html文件，在`head`内添加以下引用：
``` JavaScript
<link rel="stylesheet" href="./FluentHTML/fluent/fluent.css">
<script src="./FluentHTML/fluent-icons.js"></script>
<script src="./FluentHTML/MsintX.UI.js"></script>
```  
然后，Fluent Web已经可供使用。

## 用法示例
### 主要按钮
``` html
<button class="fluent-PrimaryButton">主要按钮<button>
```  

### 次要按钮
``` html
<button class="fluent-Button">次要按钮<button>
```  

### 输入框
``` html
<input class="fluent-TextBox" placeholder="PlaceHolder">
```  
由于篇幅原因 此处抛出一个总结：`fluent-`前缀+WinUI命名风格即为控件class
## FAQ
### Q：`MsintX.UI.js`是用来干啥的？
### A:用于使主要按钮继承Button样式、TextBox自动::after绘制焦点动画等
<br>  

### Q：扎啤吧那你直接修css不就行了吗
### A：还原微软（手动doge
<br>  

### Q：要是我不引用`MsintX.UI.js`会咋样
### A：恭喜您会获得一个私全家UI
<br>  

### Q：我该如何使用Fluent图标？
### A：图标已在`根目录/FluentHTML/icons`内置且为svg格式
<br>  

### Q：FAQ这就没了？？？
### A：别急

## Gallery预览
方式1：
  - 确保计算机安装了git和浏览器
  - 依旧使用`git clone https://github.com/MsintX/FluentWeb.git`克隆此仓库
  - 使用浏览器打开根目录html

方式2：
  - 确保计算机安装了Python
  - 还是使用`git clone https://github.com/MsintX/FluentWeb.git`克隆此仓库
  - 打开终端，cd到仓库根目录
  - 执行`python -m http.server 8080`或`sudo python -m http.server 80 #不推荐`

方式3：
  - 直接访问此项目部署的[Github Pages](https://msintx.github.io/FluentWeb)  

## 上游来源与许可

FluentWeb的Fluent组件样式、组件设计和图标集合参考[zhouchentao666/react-fluent](https://github.com/zhouchentao666/react-fluent)。上游采用`Apache License 2.0`。仓库保留LICENSE与NOTICE归属文件。FluentWeb的原生JavaScript迁移实现及优化/新增央视由本仓库维护
