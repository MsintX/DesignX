/**
 * Qt 控件：Flyout（flyout.py）
 *  - 出现：slide + opacity 187ms OutQuad（slideAni + opacityAni 187ms OutQuad）
 *  - 四种方向：PULL_UP / DROP_DOWN / SLIDE_RIGHT / SLIDE_LEFT（位移 8px）
 *  - 关闭：fadeOutAni 120ms
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export type FlyoutType = 'pullup' | 'dropdown' | 'left' | 'right'

interface Props {
  title?: string
  content: ReactNode
  anchor: HTMLElement | null
  open: boolean
  type?: FlyoutType
  onClose: () => void
}

export const Flyout = ({ title, content, anchor, open, type = 'pullup', onClose }: Props) => {
  const [show, setShow] = useState(false)
  const [pos, setPos] = useState({ left: 0, top: 0 })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && anchor) {
      const r = anchor.getBoundingClientRect()
      const w = ref.current?.offsetWidth ?? 240
      const h = ref.current?.offsetHeight ?? 80
      let left = r.left, top = r.top
      if (type === 'pullup') { left = r.left; top = r.top - h - 8 }
      else if (type === 'dropdown') { left = r.left; top = r.bottom + 8 }
      else if (type === 'left') { left = r.left - w - 8; top = r.top }
      else if (type === 'right') { left = r.right + 8; top = r.top }
      setPos({ left, top })
      requestAnimationFrame(() => setShow(true))
    } else {
      setShow(false)
    }
  }, [open, anchor, type])

  if (!open) return null

  return createPortal(
    <div
      ref={ref}
      className={`f-flyout f-flyout--${type}`}
      data-show={show}
      style={{ left: pos.left, top: pos.top }}
    >
      {title && <div className="f-flyout__title">{title}</div>}
      <div className="f-flyout__content">{content}</div>
    </div>,
    document.body
  )
}

/**
 * TeachingTip：内容更丰富的引导浮层（对标 teaching_tip.py）
 * 带标题、正文、可选操作按钮与关闭按钮。
 */
interface TeachingTipProps {
  title: string
  content: ReactNode
  anchor: HTMLElement | null
  open: boolean
  type?: FlyoutType
  actionText?: string
  onAction?: () => void
  onClose: () => void
}

export const TeachingTip = ({ title, content, anchor, open, type = 'dropdown', actionText, onAction, onClose }: TeachingTipProps) => {
  const [show, setShow] = useState(false)
  const [pos, setPos] = useState({ left: 0, top: 0 })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && anchor) {
      const r = anchor.getBoundingClientRect()
      const w = ref.current?.offsetWidth ?? 280
      const h = ref.current?.offsetHeight ?? 120
      let left = r.left, top = r.top
      if (type === 'pullup') { left = r.left; top = r.top - h - 8 }
      else if (type === 'dropdown') { left = r.left; top = r.bottom + 8 }
      else if (type === 'left') { left = r.left - w - 8; top = r.top }
      else if (type === 'right') { left = r.right + 8; top = r.top }
      setPos({ left, top })
      requestAnimationFrame(() => setShow(true))
    } else {
      setShow(false)
    }
  }, [open, anchor, type])

  if (!open) return null

  return createPortal(
    <div
      ref={ref}
      className="f-teachingtip"
      data-show={show}
      style={{ left: pos.left, top: pos.top }}
    >
      <button className="f-teachingtip__close" onClick={onClose} aria-label="close">✕</button>
      <div className="f-teachingtip__title">{title}</div>
      <div className="f-teachingtip__content">{content}</div>
      <div className="f-teachingtip__actions">
        {actionText && (
          <button className="f-btn f-btn--primary f-btn--sm" onClick={() => { onAction?.(); onClose() }}>
            {actionText}
          </button>
        )}
        <button className="f-btn f-btn--sm" onClick={onClose}>关闭</button>
      </div>
    </div>,
    document.body
  )
}
