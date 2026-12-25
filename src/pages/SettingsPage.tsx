/**
 * 对应 examples/gallery/app/view/setting_interface.py 的 SettingInterface。
 * 个人化组：Mica 效果(SwitchButton)、应用主题(Light/Dark/System → Segmented)、主题色(Color)。
 * 关于组：帮助链接、关于卡片（版本信息，使用 PushButton 跳转）。
 * 主题模式与主题色均真实生效（调用 onThemeChange / onThemeColorChange）。
 * 颜色色板点击后迅速旋转 1 圈；其余控件均使用 webfluent 内置组件。
 */
import { useState, type ReactNode } from 'react'
import { SwitchButton } from '../fluent/SwitchButton'
import { Segmented } from '../fluent/Pivot'
import { PushButton } from '../fluent/Button'
import { TransparentIcon, BrushIcon, PaletteIcon, HelpIcon, InfoIcon } from '../fluent/icons'

interface SettingsPageProps {
  theme: 'light' | 'dark'
  themeColor: string
  onThemeChange: (t: 'light' | 'dark') => void
  onThemeColorChange: (c: string) => void
}

/** 点击后让元素自身迅速旋转 1 圈（移除 class 以便下次再触发） */
function spinSelf(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  el.classList.remove('is-spin')
  void el.offsetWidth
  el.classList.add('is-spin')
}
function clearSpin(e: React.AnimationEvent<HTMLElement>) {
  e.currentTarget.classList.remove('is-spin')
}

function CardGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="setgroup">
      <div className="setgroup__title">{title}</div>
      <div className="setgroup__body">{children}</div>
    </div>
  )
}

function SettingCard({
  icon, title, content, children,
}: {
  icon: ReactNode; title: string; content?: string
  children?: React.ReactNode
}) {
  return (
    <div className="setcard">
      <span className="setcard__icon">{icon}</span>
      <div className="setcard__text">
        <div className="setcard__title">{title}</div>
        {content && <div className="setcard__content">{content}</div>}
      </div>
      {children && <div className="setcard__control">{children}</div>}
    </div>
  )
}

const MODES = ['Light', 'Dark', 'System'] as const

export default function SettingsPage({
  themeColor, onThemeChange, onThemeColorChange,
}: SettingsPageProps) {
  const [mode, setMode] = useState<'Light' | 'Dark' | 'System'>('Light')
  const [mica, setMica] = useState(true)

  const chooseMode = (m: 'Light' | 'Dark' | 'System') => {
    setMode(m)
    if (m === 'Light') onThemeChange('light')
    else if (m === 'Dark') onThemeChange('dark')
    else onThemeChange(
      window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    )
  }

  const colorPresets = ['#009faa', '#0078d4', '#e7430a', '#c42b1c', '#8b00d4', '#107c10']

  return (
    <div className="g-page">
      <div className="g-page__title">Settings</div>
      <div className="g-page__caption">React-Fluent Gallery</div>

      <div className="g-page__body f-scroll" style={{ paddingBottom: 36 }}>
        <CardGroup title="Personalization">
          <SettingCard
            icon={<TransparentIcon />}
            title="Mica effect"
            content="Apply semi transparent to windows and surfaces"
          >
            {/* 内置 SwitchButton（不显示 On/Off 文字，仅开关） */}
            <SwitchButton defaultChecked={mica} onChange={setMica} onText="" offText="" />
          </SettingCard>

          <SettingCard
            icon={<BrushIcon />}
            title="Application theme"
            content="Change the appearance of your application"
          >
            {/* 内置 Segmented 作为模式选择器 */}
            <Segmented
              items={[...MODES]}
              defaultIndex={MODES.indexOf(mode)}
              onChange={i => chooseMode(MODES[i])}
            />
          </SettingCard>

          <SettingCard
            icon={<PaletteIcon />}
            title="Theme color"
            content="Change the theme color of your application"
          >
            {/* 颜色色板无对应内置组件，保留自定义实现（点击旋转 1 圈） */}
            <div className="setcard__colors">
              {colorPresets.map(c => (
                <button
                  key={c}
                  className="setcard__color"
                  data-selected={themeColor.toLowerCase() === c.toLowerCase()}
                  style={{ background: c }}
                  onClick={e => { spinSelf(e); onThemeColorChange(c) }}
                  onAnimationEnd={clearSpin}
                />
              ))}
              <label className="setcard__color setcard__color--custom" style={{ background: themeColor }}>
                <input
                  type="color"
                  value={themeColor}
                  onChange={e => onThemeColorChange(e.target.value)}
                />
              </label>
            </div>
          </SettingCard>
        </CardGroup>

        <CardGroup title="About">
          <SettingCard
            icon={<HelpIcon />}
            title="Help"
            content="Discover new features and learn useful tips about React-Fluent"
          >
            {/* 内置 PushButton 跳转帮助页 */}
            <PushButton onClick={() => window.open('https://qfluentwidgets.com', '_blank')}>
              Open
            </PushButton>
          </SettingCard>
          <SettingCard
            icon={<InfoIcon />}
            title="About"
            content="© 2023, zhiyiYo. Version 1.5.4"
          >
            {/* 内置 PushButton 跳转 GitHub */}
            <PushButton onClick={() => window.open('https://github.com/zhiyiYo/PyQt-Fluent-Widgets', '_blank')}>
              Open
            </PushButton>
          </SettingCard>
        </CardGroup>
      </div>
    </div>
  )
}
