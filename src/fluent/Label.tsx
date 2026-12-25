/**
 * Qt 控件：FluentLabelBase 系列（label.py）
 * CaptionLabel 12 / BodyLabel 14 / StrongBodyLabel 14 DemiBold /
 * SubtitleLabel 20 DemiBold / TitleLabel 28 DemiBold /
 * LargeTitleLabel 40 DemiBold / DisplayLabel 68 DemiBold
 */
import type { CSSProperties, ReactNode } from 'react'

const make = (size: number, weight: number) =>
  ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
    <div style={{ fontSize: size, fontWeight: weight, lineHeight: 1.35, color: 'var(--f-text)', ...style }}>
      {children}
    </div>
  )

export const CaptionLabel = make(12, 400)
export const BodyLabel = make(14, 400)
export const StrongBodyLabel = make(14, 600)
export const SubtitleLabel = make(20, 600)
export const TitleLabel = make(28, 600)
export const LargeTitleLabel = make(40, 600)
export const DisplayLabel = make(68, 600)

/** HyperlinkLabel（label.qss：主题色，hover 变 dark1） */
export const HyperlinkLabel = ({ children, url }: { children: ReactNode; url?: string }) => (
  <a
    href={url ?? '#'}
    target={url ? '_blank' : undefined}
    style={{ color: 'var(--theme-primary)', fontSize: 14, textDecoration: 'none' }}
    onMouseEnter={e => (e.currentTarget.style.color = 'var(--theme-dark-1)')}
    onMouseLeave={e => (e.currentTarget.style.color = 'var(--theme-primary)')}
    onClick={e => !url && e.preventDefault()}
  >
    {children}
  </a>
)
