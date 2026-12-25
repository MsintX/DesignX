/**
 * 应用外壳：对应 examples/gallery demo.py 的 FluentWindow + NavigationInterface。
 * 窗口 = flex column（TitleBar 48px + 主区）；主区 = flex row（导航 + StackedWidget）。
 */
import { useEffect, useState } from 'react'
import { FluentWindow, type NavItem } from './fluent/Window'
import { SidebarIcon } from './fluent/icons'
import { applyThemeColor, setThemeMode } from './fluent/theme'
import BasicInputPage from './pages/BasicInputPage'
import TextPage from './pages/TextPage'
import StatusPage from './pages/StatusPage'
import NavigationPage from './pages/NavigationPage'
import ViewPage from './pages/ViewPage'
import DialogPage from './pages/DialogPage'
import IconPage from './pages/IconPage'
import SettingsPage from './pages/SettingsPage'

const navItems: NavItem[] = [
  { key: 'basic', text: 'Basic input', icon: <SidebarIcon name="Application" /> },
  { key: 'text', text: 'Text', icon: <SidebarIcon name="Font" /> },
  { key: 'status', text: 'Status & info', icon: <SidebarIcon name="Completed" /> },
  { key: 'nav', text: 'Navigation', icon: <SidebarIcon name="Layout" /> },
  { key: 'view', text: 'View', icon: <SidebarIcon name="View" /> },
  { key: 'icons', text: 'Icons', icon: <SidebarIcon name="LibraryFill" /> },
  { key: 'dialog', text: 'Dialogs', icon: <SidebarIcon name="Chat" /> },
  { key: 'settings', text: 'Settings', icon: <SidebarIcon name="DeveloperTools" />, position: 'bottom' },
]

export default function App() {
  const [current, setCurrent] = useState('basic')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [themeColor, setThemeColor] = useState('#0078D4')   // 默认深蓝

  // 应用主题色与主题模式
  useEffect(() => { applyThemeColor(themeColor) }, [themeColor])
  useEffect(() => { setThemeMode(theme) }, [theme])

  const pages: Record<string, React.ReactNode> = {
    basic: <BasicInputPage />,
    text: <TextPage />,
    status: <StatusPage />,
    nav: <NavigationPage />,
    view: <ViewPage />,
    icons: <IconPage theme={theme} />,
    dialog: <DialogPage />,
    settings: (
      <SettingsPage
        theme={theme}
        themeColor={themeColor}
        onThemeChange={setTheme}
        onThemeColorChange={setThemeColor}
      />
    ),
  }

  return (
    <FluentWindow title="DesignX Gallery" items={navItems} currentKey={current} onSelect={setCurrent}>
      {pages[current]}
    </FluentWindow>
  )
}
