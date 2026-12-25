import { createPortal } from 'react-dom'
import { useEffect, useState } from 'react'

interface FloatingMenuProps {
  /** 触发器 DOM，用于定位（position: fixed 基于视口坐标） */
  anchor: HTMLElement | null
  items: string[]
  onSelect: (index: number) => void
}

/**
 * 浮层菜单（供 SplitButton / SplitToolButton 复用）
 * 通过 createPortal 渲染到 <body>，避免被父级 overflow:hidden 容器裁剪；
 * 并随页面滚动 / 窗口缩放实时跟随触发器位置。
 * 菜单项的 mousedown 已阻止冒泡，避免触发外部关闭监听导致选择失效。
 */
export const FloatingMenu = ({ anchor, items, onSelect }: FloatingMenuProps) => {
  const [pos, setPos] = useState<{ left: number; top: number; minWidth: number } | null>(null)

  useEffect(() => {
    if (!anchor) return
    const upd = () => {
      const r = anchor.getBoundingClientRect()
      setPos({ left: r.left, top: r.bottom + 4, minWidth: r.width })
    }
    upd()
    const onScroll = () => upd()
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onScroll)
    }
  }, [anchor])

  if (!pos) return null
  return createPortal(
    <div
      className="f-menu f-menu--split"
      style={{ position: 'fixed', left: pos.left, top: pos.top, minWidth: pos.minWidth }}
    >
      {items.map((it, i) => (
        <div
          key={it}
          className="f-menu__item"
          onMouseDown={e => e.stopPropagation()}
          onClick={() => onSelect(i)}
        >{it}</div>
      ))}
    </div>,
    document.body
  )
}
