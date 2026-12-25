/** 内联 SVG 图标（对应 qfluentwidgets/_rc/images 中的 FluentIcon 资源） */
import { useEffect, useState, type CSSProperties } from 'react'

interface IconProps { size?: number; color?: string; style?: CSSProperties }

/** CheckBox 勾选图标：直接取自 _rc/images/check_box/Accept_white.svg 的 path */
export const AcceptIcon = ({ size = 13, color = '#ffffff' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 3500 3500">
    <path
      fill={color}
      transform="translate(700, 1000)"
      d="M0 768 q0 -34.67 25.34 -60 q25.34 -25.33 59.99 -25.33 q34.67 0 60 25.33 l537.34 536 l1220 -1218.67 q25.33 -25.33 60 -25.33 q34.66 0 59.99 25.34 q25.34 25.34 25.34 59.99 q0 34.67 -25.33 60 l-1280 1280 q-25.34 25.34 -60 25.34 q-34.67 0 -60 -25.34 l-597.34 -597.33 q-25.33 -25.33 -25.33 -60 Z"
    />
  </svg>
)

/** 下拉箭头 ChevronDown */
export const ChevronDownIcon = ({ size = 12, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
    <path d="M2.15 4.65a.5.5 0 0 1 .7 0L6 7.79l3.15-3.14a.5.5 0 1 1 .7.7l-3.5 3.5a.5.5 0 0 1-.7 0l-3.5-3.5a.5.5 0 0 1 0-.7Z" fill={color}/>
  </svg>
)

export const ChevronUpIcon = ({ size = 12, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" style={{ transform: 'rotate(180deg)' }}>
    <path d="M2.15 4.65a.5.5 0 0 1 .7 0L6 7.79l3.15-3.14a.5.5 0 1 1 .7.7l-3.5 3.5a.5.5 0 0 1-.7 0l-3.5-3.5a.5.5 0 0 1 0-.7Z" fill={color}/>
  </svg>
)

/** 关闭 × */
export const CloseIcon = ({ size = 10, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 10 10">
    <path d="M0.7 0L5 4.3L9.3 0L10 0.7L5.7 5L10 9.3L9.3 10L5 5.7L0.7 10L0 9.3L4.3 5L0 0.7Z" fill={color}/>
  </svg>
)

/** 汉堡菜单（导航展开按钮） */
export const MenuIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16">
    <path d="M1.5 3.25h13v1.5h-13v-1.5Zm0 4h13v1.5h-13v-1.5Zm0 4h13v1.5h-13v-1.5Z" fill={color}/>
  </svg>
)

/** 标题栏：最小化 / 最大化 / 关闭 */
export const MinimizeGlyph = () => (
  <svg width={10} height={10} viewBox="0 0 10 10"><rect y="4.5" width="10" height="1" fill="currentColor"/></svg>
)
export const MaximizeGlyph = () => (
  <svg width={10} height={10} viewBox="0 0 10 10"><rect x="0.5" y="0.5" width="9" height="9" rx="1.5" fill="none" stroke="currentColor"/></svg>
)

/** InfoBar 四种状态图标（_rc/images/info_bar/*.svg 同形） */
export const InfoIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16">
    <circle cx="8" cy="8" r="8" fill="#0070cb"/>
    <path d="M8 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm-.75 3.5h1.5V12h-1.5V7.5Z" fill="#fff"/>
  </svg>
)
export const SuccessIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16">
    <circle cx="8" cy="8" r="8" fill="#0f7b0f"/>
    <path d="M4.2 8.2l2.4 2.4 5-5-.85-.85-4.15 4.15-1.55-1.55-.85.85Z" fill="#fff"/>
  </svg>
)
export const WarningIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16">
    <circle cx="8" cy="8" r="8" fill="#9d5d00"/>
    <path d="M7.25 4h1.5v5h-1.5V4ZM8 10.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="#fff"/>
  </svg>
)
export const ErrorIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16">
    <circle cx="8" cy="8" r="8" fill="#c42b1c"/>
    <path d="M5.05 4.35 8 7.3l2.95-2.95.7.7L8.7 8l2.95 2.95-.7.7L8 8.7l-2.95 2.95-.7-.7L7.3 8 4.35 5.05l.7-.7Z" fill="#fff"/>
  </svg>
)

/** 通用导航图标 */
export const HomeIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M7.45 1.53a.85.85 0 0 1 1.1 0l5.8 4.94c.4.34.16 1-.37 1h-.73v5.53c0 .55-.45 1-1 1H9.9V10.5a1.9 1.9 0 1 0-3.8 0V14H3.75c-.55 0-1-.45-1-1V7.47h-.73c-.53 0-.77-.66-.37-1l5.8-4.94Z" stroke={color} strokeWidth="1.1"/>
  </svg>
)
export const EditIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M10.9 1.9a2 2 0 0 1 2.83 2.83l-8.5 8.5-3.54 1.06 1.06-3.54 8.15-8.85Z" stroke={color} strokeWidth="1.1"/>
  </svg>
)
export const TextIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16">
    <path d="M2 2.5h12v1.6H8.8V14H7.2V4.1H2V2.5Z" fill={color}/>
  </svg>
)
export const RingIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.6"/>
    <path d="M8 2a6 6 0 0 1 6 6" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
)
export const TabIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" stroke={color} strokeWidth="1.1"/>
    <path d="M1.5 6h13M6 2.5V6" stroke={color} strokeWidth="1.1"/>
  </svg>
)
export const CardIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke={color} strokeWidth="1.1"/>
    <path d="M1.5 6.5h13" stroke={color} strokeWidth="1.1"/>
  </svg>
)
export const ChatIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M8 2a6 6 0 0 1 6 6 6 6 0 0 1-6 6c-1 0-1.96-.24-2.8-.68L2 14l.68-3.2A6 6 0 0 1 8 2Z" stroke={color} strokeWidth="1.1"/>
  </svg>
)
export const SettingsIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="2.2" stroke={color} strokeWidth="1.1"/>
    <path d="M8 1.5c.5 0 1 .05 1.46.16l.34 1.54a5 5 0 0 1 1.6.93l1.5-.5c.6.72 1.06 1.56 1.33 2.48l-1.17 1.06a5 5 0 0 1 0 1.86l1.17 1.06a6.5 6.5 0 0 1-1.33 2.48l-1.5-.5a5 5 0 0 1-1.6.93l-.34 1.54a6.55 6.55 0 0 1-2.92 0l-.34-1.54a5 5 0 0 1-1.6-.93l-1.5.5A6.5 6.5 0 0 1 1.77 10.1l1.17-1.06a5 5 0 0 1 0-1.86L1.77 6.1a6.5 6.5 0 0 1 1.33-2.48l1.5.5a5 5 0 0 1 1.6-.93l.34-1.54C7 1.55 7.5 1.5 8 1.5Z" stroke={color} strokeWidth="1.1"/>
  </svg>
)
export const SendIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16">
    <path d="M2.84 3.8 12.3 8l-9.46 4.2L3.9 8.5H9v-1H3.9L2.84 3.8ZM1.5 3l1.44 5L1.5 13a.5.5 0 0 0 .75.57l12-5.5a.5.5 0 0 0 0-.9l-12-5.5A.5.5 0 0 0 1.5 3Z" fill={color}/>
  </svg>
)

/** 搜索放大镜（SearchLineEdit 前缀图标） */
export const SearchIcon = ({ size = 14, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="4.5" stroke={color} strokeWidth="1.3" />
    <path d="M10.5 10.5 14 14" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

/** 九宫格（Icons 导航项） */
export const TilesIcon = ({ size = 16, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill={color}>
    <rect x="1.5" y="1.5" width="5" height="5" rx="1" />
    <rect x="9.5" y="1.5" width="5" height="5" rx="1" />
    <rect x="1.5" y="9.5" width="5" height="5" rx="1" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
  </svg>
)

/** Mica 效果（透明/亚克力，重叠窗格） */
export const TransparentIcon = ({ size = 22, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <rect x="2.5" y="3" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.1" />
    <rect x="5.5" y="5" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.1" />
  </svg>
)

/** Application theme（画笔） */
export const BrushIcon = ({ size = 22, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M11 2.5 13.5 5 12.3 6.2 9.8 3.7 11 2.5Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
    <path d="M10 4 4 10c-.8.8-1.2 1.8-1.2 2.8 0 .6.5 1.1 1.1 1.1.9 0 1.9-.5 2.7-1.2L12 6" stroke={color} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** Theme color（调色板） */
export const PaletteIcon = ({ size = 22, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M8 2a6 6 0 0 0 0 12c.8 0 1.2-.6 1.2-1.2 0-.4-.2-.7-.2-1 0-.5.4-.9.9-.9H11a2 2 0 0 0 2-2A6 6 0 0 0 8 2Z" stroke={color} strokeWidth="1.1" />
    <circle cx="5.5" cy="6" r=".8" fill={color} />
    <circle cx="8" cy="4.6" r=".8" fill={color} />
    <circle cx="10.8" cy="6" r=".8" fill={color} />
  </svg>
)

/** Help（问号） */
export const HelpIcon = ({ size = 22, color = 'currentColor' }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.2" />
    <path d="M6.4 6.1c0-1 .8-1.7 1.8-1.7s1.7.7 1.7 1.6c0 .9-.6 1.3-1.1 1.7-.5.4-.6.7-.6 1.3" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="8" cy="11.3" r=".9" fill={color} />
  </svg>
)

/**
 * 侧栏图标：引用 public/icons 下的 Fluent 官方 SVG 资源（<Name>_black/_white.svg），
 * 随 data-theme 在明暗两种字形间自动切换。name 即文件名去掉后缀的部分（如 "Home"）。
 * 使用相对路径，兼容 GitHub Pages 子路径与本地 file:// 直接打开。
 */
export const SidebarIcon = ({ name, size = 16 }: { name: string; size?: number }) => {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const obs = new MutationObserver(() => setDark(document.documentElement.dataset.theme === 'dark'))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])
  const suffix = dark ? 'white' : 'black'
  return (
    <img
      src={`icons/${name}_${suffix}.svg`}
      width={size}
      height={size}
      alt=""
      style={{ display: 'block', width: size, height: size }}
    />
  )
}
