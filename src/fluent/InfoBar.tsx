/**
 * Qt 控件：InfoBar（info_bar.py）
 *  - 出现：slideIn 200ms OutQuad（上滑 -16px + 淡入）
 *  - 停留 duration(默认 1000ms) 后自动 fadeOut 200ms（__fadeOut），动画结束卸载
 *  - 关闭按钮：立即触发 fadeOut
 * 四种类型底色：Info #f4f4f4 / Success #dff6dd / Warning #fff4ce / Error #fde7e9
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CloseIcon, ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from './icons'

export type InfoBarType = 'info' | 'success' | 'warning' | 'error'

const icons: Record<InfoBarType, ReactNode> = {
  info: <InfoIcon />,
  success: <SuccessIcon />,
  warning: <WarningIcon />,
  error: <ErrorIcon />,
}

interface Props {
  type: InfoBarType
  title: string
  content: string
  closable?: boolean
  /** 显示时长(ms)，<0 表示永不自动消失；默认 1000（info_bar.py duration=1000） */
  duration?: number
}

export const InfoBar = ({ type, title, content, closable = true, duration = 1000 }: Props) => {
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  // 定时自动消失（showEvent 中 QTimer.singleShot(duration, __fadeOut)）
  useEffect(() => {
    if (duration < 0) return
    const t = window.setTimeout(() => setLeaving(true), duration)
    return () => clearTimeout(t)
  }, [duration])

  if (!visible) return null

  return (
    <div
      className={`f-infobar ${leaving ? 'f-infobar--leave' : 'f-infobar--enter'}`}
      data-type={type}
      onAnimationEnd={() => { if (leaving) setVisible(false) }}   // fadeOut 结束卸载
    >
      <span className="f-infobar__icon">{icons[type]}</span>
      <span className="f-infobar__title">{title}</span>
      <span className="f-infobar__content">{content}</span>
      {closable && (
        <button className="f-infobar__close" onClick={() => setLeaving(true)}>
          <CloseIcon />
        </button>
      )}
    </div>
  )
}

/**
 * Qt 控件：InfoBadge / DotInfoBadge（info_badge.py 状态色）
 * 出现动画：scale + opacity 167ms OutCubic（写在 fluent.css .f-badge）
 */
export const InfoBadge = ({ value, level = 'attention' }: {
  value: string | number
  level?: 'attention' | 'info' | 'success' | 'warning' | 'error'
}) => (
  <span className="f-badge" data-level={level === 'attention' ? undefined : level}>{value}</span>
)

export const DotInfoBadge = ({ level = 'attention' }: { level?: 'attention' | 'info' | 'success' | 'warning' | 'error' }) => (
  <span className="f-badge f-badge--dot" data-level={level === 'attention' ? undefined : level} />
)

/**
 * Qt 控件：ToolTip（tool_tip.py）
 *  - 鼠标进入后延迟 300ms 显示（ToolTipFilter showDelay=300）
 *  - 淡入 150ms OutCubic（opacityAni 150ms）；离开立即隐藏
 */
export const ToolTipWrapper = ({ tip, children, delay = 300 }: { tip: string; children: ReactNode; delay?: number }) => {
  const [show, setShow] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const onEnter = () => {
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setShow(true), delay)   // 显示延迟
  }
  const onLeave = () => {
    clearTimeout(timer.current)
    setShow(false)                                                   // 离开立即隐藏
  }

  return (
    <span className="f-tooltip-anchor" data-tip-show={show} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {children}
      <span className="f-tooltip">{tip}</span>
    </span>
  )
}
