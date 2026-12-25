/**
 * Qt 结构：FluentWindow = MSFluentTitleBar(48px) + NavigationInterface + StackedWidget
 * 来源：window/fluent_window.py、components/navigation/*
 *  - 标题栏按钮 46×32（qframelesswindow TitleBarButton）
 *  - 导航展开 322px / 折叠 48px（navigation_panel.py expandAni 150ms OutQuad）
 *  - 条目 36px 高，图标绘制于 (11.5,10) 16×16，文字 x=44
 *  - 选中指示条：ScaleSlideAnimation Vertical 600ms（两段贝塞尔近似）随选中项滑动
 *  - 菜单按钮箭头：rotateAni 150ms（展开/折叠旋转 180°）
 */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { MaximizeGlyph, MenuIcon, MinimizeGlyph, CloseIcon } from './icons'

// 窗口宽度小于该值视为「过小」：侧栏自动完全隐藏，点击浮标展开为覆盖层
const NARROW_THRESHOLD = 640

/* ---------------- TitleBar ---------------- */
export const TitleBar = ({ title }: { title: string }) => (
  <div className="f-titlebar">
    {/* 窗口图标 18×18 */}
    <svg className="f-titlebar__icon" viewBox="0 0 18 18">
      <rect width="18" height="18" rx="4" fill="var(--theme-primary)" />
      <text x="9" y="13" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="600">F</text>
    </svg>
    <span className="f-titlebar__title">{title}</span>
    <span className="f-titlebar__spacer" />
    <div className="f-titlebar__btns">
      <button className="f-titlebar__btn"><MinimizeGlyph /></button>
      <button className="f-titlebar__btn"><MaximizeGlyph /></button>
      <button className="f-titlebar__btn f-titlebar__btn--close"><CloseIcon /></button>
    </div>
  </div>
)

/* ---------------- NavigationInterface ---------------- */
export interface NavItem {
  key: string
  text: string
  icon: ReactNode
  position?: 'top' | 'bottom'
}

interface NavProps {
  items: NavItem[]
  currentKey: string
  onSelect: (key: string) => void
}

export const NavigationInterface = ({ items, currentKey, onSelect }: NavProps) => {
  const [collapsed, setCollapsed] = useState(false)
  const [narrow, setNarrow] = useState(false)   // 窗口过小：侧栏隐藏为覆盖层
  const [open, setOpen] = useState(false)       // 窄屏下侧栏是否展开
  const navRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [indTop, setIndTop] = useState(10)   // 选中指示条垂直位置（随选中项滑动）
  // 微软商店紧凑模式下，悬停条目弹出的标签（portal 渲染，避免被侧栏 overflow 裁剪）
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null)
  const [tipVisible, setTipVisible] = useState(false)   // 控制淡出（卸载前保留 DOM）
  const tipTimer = useRef<number | undefined>(undefined)

  // 监听窗口尺寸：过窄自动隐藏侧栏
  useEffect(() => {
    const onResize = () => {
      const n = window.innerWidth < NARROW_THRESHOLD
      setNarrow(n)
      document.documentElement.dataset.narrowWindow = n ? 'true' : 'false'  // 供标题栏图标隐藏
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const top = items.filter(i => i.position !== 'bottom')
  const bottom = items.filter(i => i.position === 'bottom')

  // 选中指示条随选中项滑动（ScaleSlideAnimation Vertical 600ms 贝塞尔近似）
  useLayoutEffect(() => {
    const el = itemRefs.current[currentKey]
    const nav = navRef.current
    if (!el || !nav) return
    const r = el.getBoundingClientRect()
    const pr = nav.getBoundingClientRect()
    const topY = r.top - pr.top + (r.height - 16) / 2   // 指示条 16px 高，垂直居中
    setIndTop(topY)
  }, [currentKey, collapsed])

  const handleSelect = (key: string) => {
    onSelect(key)
    if (narrow) setOpen(false)   // 窄屏下点击条目后收起覆盖层
  }

  const renderItem = (item: NavItem) => (
    <button
      key={item.key}
      ref={el => { itemRefs.current[item.key] = el }}
      className="f-nav__item"
      data-selected={item.key === currentKey}
      onClick={() => handleSelect(item.key)}
      onMouseEnter={e => {
        // 仅紧凑（微软商店）模式：悬停弹出标签，对标 PyQt NavigationToolTipFilter
        if (collapsed && !narrow) {
          const r = e.currentTarget.getBoundingClientRect()
          if (tipTimer.current) window.clearTimeout(tipTimer.current)
          setTip({ text: item.text, x: r.right + 8, y: r.top + r.height / 2 })
          setTipVisible(true)
        }
      }}
      onMouseLeave={() => {
        setTipVisible(false)
        // 淡出完成后再卸载，避免文字/位置跳动
        tipTimer.current = window.setTimeout(() => setTip(null), 180)
      }}
    >
      <span className="f-nav__item-icon">{item.icon}</span>
      {/* 文字始终渲染，折叠时由 CSS 淡出/裁剪，对齐 PyQt expandAni 的 compacted 行为 */}
      <span className="f-nav__item-text">{item.text}</span>
    </button>
  )

  return (
    <>
      {/* 窄屏：浮标直接叠加在标题栏软件图标上，点击展开/收起（始终显示） */}
      {narrow && (
        <button className="f-nav__fab" onClick={() => setOpen(o => !o)} aria-label="Toggle navigation" title="Toggle navigation">
          <MenuIcon />
        </button>
      )}
      <div ref={navRef} className="f-nav" data-collapsed={collapsed && !narrow} data-narrow={narrow} data-open={open}>
        {/* 选中指示小蓝条（单一滑动元素，沿左侧边缘滑动，ScaleSlide 600ms 贝塞尔） */}
        <div className="f-nav__indicator" style={{ transform: `translateY(${indTop}px)` }} />
        {/* 展开/折叠按钮（NavigationToolButton 40×36，箭头旋转 180°） */}
        <button
          className="f-nav__menu-btn"
          data-collapsed={collapsed}
          onClick={() => (narrow ? setOpen(o => !o) : setCollapsed(!collapsed))}
          title={narrow ? 'Toggle navigation' : '切换微软商店侧栏'}
          style={{ transition: 'background-color 120ms var(--ease-outcubic)' }}
        >
          <span style={{
            display: 'inline-flex',
            transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 150ms var(--ease-outcubic)',   // rotateAni 150ms
          }}>
            <MenuIcon />
          </span>
        </button>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {top.map(renderItem)}
        </div>
        <div className="f-nav__stretch" />
        <div className="f-nav__separator" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 4 }}>
          {bottom.map(renderItem)}
        </div>
      </div>
      {/* 窄屏展开时：点击侧栏以外区域（半透明遮罩）收起侧栏 */}
      {narrow && open && (
        <div className="f-nav__scrim" onClick={() => setOpen(false)} aria-hidden="true" />
      )}
      {/* 微软商店紧凑模式：悬停条目标签（portal 到 body，固定定位，亚克力 + 淡出） */}
      {tip && createPortal(
        <div
          className={`f-nav__tip${tipVisible ? '' : ' f-nav__tip--hidden'}`}
          style={{ left: tip.x, top: tip.y }}
        >{tip.text}</div>,
        document.body,
      )}
    </>
  )
}

/* ---------------- FluentWindow ---------------- */
interface WindowProps {
  title: string
  items: NavItem[]
  currentKey: string
  onSelect: (key: string) => void
  children: ReactNode
}

export const FluentWindow = ({ title, items, currentKey, onSelect, children }: WindowProps) => (
  <div className="f-window">
    <TitleBar title={title} />
    <div className="f-window__main">
      <NavigationInterface items={items} currentKey={currentKey} onSelect={onSelect} />
      {/* StackedWidget：左上圆角 10、半透明白；切换页面时新页面从下方滑入并淡入（key 触发重挂载播放动画） */}
      <div className="f-window__stack">
        <div className="f-window__page" key={currentKey}>{children}</div>
      </div>
    </div>
  </div>
)
