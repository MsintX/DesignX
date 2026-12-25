/**
 * React-Fluent 下拉选择：ComboBox / EditableComboBox
 * 下拉箭头下沉与回弹动画、上下翻转方向、当前项主题色指示条。
 * 下拉浮层通过 createPortal 渲染到 body，避免被父级 overflow:hidden 容器裁剪，
 * 并随页面滚动 / 窗口缩放实时跟随触发器位置。
 */
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDownIcon } from './icons'

interface Props {
  items: string[]
  defaultIndex?: number
  disabled?: boolean
  placeholder?: string
  /** 可编辑：触发器变为输入框，可键入自定义文本 */
  editable?: boolean
  onChange?: (index: number) => void
}

type MenuPos = { left: number; top: number; minWidth: number }

// 菜单最大高度（超出则内部滚动），用于方向决策与边界夹紧
const MENU_MAX_H = 280
const ITEM_H = 32

export const ComboBox = ({ items, defaultIndex = 0, disabled = false, placeholder, editable = false, onChange }: Props) => {
  const [index, setIndex] = useState(editable ? -1 : defaultIndex)
  const [text, setText] = useState(editable && defaultIndex >= 0 ? items[defaultIndex] : '')
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [bounce, setBounce] = useState(false)
  const [dir, setDir] = useState<'down' | 'up'>('down')
  const [pos, setPos] = useState<MenuPos | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  const computeDir = (): 'down' | 'up' => {
    const el = rootRef.current
    if (!el) return 'down'
    const r = el.getBoundingClientRect()
    const menuH = Math.min(items.length * ITEM_H + 12, MENU_MAX_H)
    const spaceBelow = window.innerHeight - r.bottom
    const spaceAbove = r.top
    // 下方放得下 → 向下；否则若上方空间更大 → 向上；都放不下则选空间更大的一侧
    if (spaceBelow < menuH && spaceAbove > spaceBelow) return 'up'
    return 'down'
  }

  // 根据触发器实时位置计算浮层坐标（向下/向上翻转，并夹紧在视口内）
  const updatePos = () => {
    const el = rootRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const menuH = Math.min(items.length * ITEM_H + 12, MENU_MAX_H)
    const d = computeDir()
    setDir(d)
    if (d === 'up') {
      // 上弹：贴着触发器上沿，顶部不低于 4px
      const top = Math.max(4, r.top - menuH - 4)
      setPos({ left: r.left, top, minWidth: r.width })
    } else {
      // 下拉：贴着触发器下沿，底部不超出视口
      const top = Math.min(r.bottom + 4, window.innerHeight - menuH - 4)
      setPos({ left: r.left, top, minWidth: r.width })
    }
  }

  // 点击浮层以外的区域关闭
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) { setOpen(false); setClosing(true) }
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  // 打开时定位，并随滚动 / 缩放实时跟随
  useEffect(() => {
    if (!open) { setPos(null); return }
    updatePos()
    const onScroll = () => updatePos()
    const onResize = () => updatePos()
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const bounceTimer = useRef<number | undefined>(undefined)
  const triggerBounce = () => {
    setPressed(false); setBounce(true)
    clearTimeout(bounceTimer.current)
    bounceTimer.current = window.setTimeout(() => setBounce(false), 500)
  }

  const toggle = () => {
    if (disabled) return
    if (open) { setClosing(true); setOpen(false) }
    else { setOpen(true); setClosing(false) }
    triggerBounce()
  }

  const onMenuAnimEnd = () => { if (closing) { setClosing(false); setOpen(false) } }

  const select = (i: number) => {
    setIndex(i); setText(items[i]); setOpen(false); setClosing(true); onChange?.(i)
  }

  return (
    <div
      ref={rootRef}
      className="f-combo"
      data-disabled={disabled}
      data-pressed={pressed}
      data-bounce={bounce}
      data-editable={editable}
      onMouseDown={() => !disabled && setPressed(true)}
      onMouseUp={triggerBounce}
      onMouseLeave={() => setPressed(false)}
      onClick={toggle}
    >
      {editable ? (
        <input
          className="f-lineedit f-combo__input"
          value={text}
          placeholder={placeholder}
          onChange={e => setText(e.target.value)}
          onFocus={() => { if (!open) { setOpen(true); setClosing(false) } }}
        />
      ) : (
        <span style={placeholder && index < 0 ? { color: 'var(--f-text-3)' } : undefined}>
          {index >= 0 ? items[index] : placeholder}
        </span>
      )}
      <span className="f-combo__chevron"><ChevronDownIcon /></span>
      {open && pos && createPortal(
        <div
          className={`f-menu ${closing ? 'f-menu--leave' : ''}`}
          data-ani={dir === 'up' ? 'pullup' : 'drop'}
          style={{ position: 'fixed', ...pos }}
          onAnimationEnd={onMenuAnimEnd}
        >
          {items.map((it, i) => (
            <div
              key={it}
              className="f-menu__item"
              data-selected={i === index}
              onMouseDown={e => e.stopPropagation()}
              onClick={e => { e.stopPropagation(); select(i) }}
            >
              {it}
            </div>
          ))}
        </div>,
        document.body
      )}
    </div>
  )
}

/** EditableComboBox：默认 editable 的下拉框 */
export const EditableComboBox = (props: Omit<Props, 'editable'>) => (
  <ComboBox {...props} editable />
)
