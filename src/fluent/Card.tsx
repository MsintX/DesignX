/**
 * Qt 控件：CardWidget / ElevatedCardWidget / HeaderCardWidget（card_widget.py）
 * 背景 rgba(255,255,255,170/255)，边框上浅下深，圆角 5。
 */
import type { CSSProperties, ReactNode } from 'react'

interface CardProps {
  children?: ReactNode
  clickable?: boolean
  elevated?: boolean
  style?: CSSProperties
  className?: string
}

export const Card = ({ children, clickable = false, elevated = false, style, className }: CardProps) => (
  <div
    className={`f-card${clickable ? ' f-card--clickable' : ''}${elevated ? ' f-card--elevated' : ''}${className ? ' ' + className : ''}`}
    style={style}
  >
    {children}
  </div>
)

export const HeaderCard = ({ title, children, style }: { title: string; children: ReactNode; style?: CSSProperties }) => (
  <div className="f-card" style={style}>
    <div className="f-card__header">{title}</div>
    <div className="f-card__body">{children}</div>
  </div>
)
