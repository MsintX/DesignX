/**
 * React-Fluent 导航控件：BreadcrumbBar / TabView
 */
import { useState, type ReactNode } from 'react'

/** BreadcrumbBar：逐级导航路径 */
export const BreadcrumbBar = ({ items, onSelect }: { items: string[]; onSelect?: (index: number) => void }) => (
  <div className="f-breadcrumb">
    {items.map((it, i) => (
      <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}>
        <span
          className="f-breadcrumb__item"
          data-last={i === items.length - 1}
          onClick={() => onSelect?.(i)}
        >
          {it}
        </span>
        {i < items.length - 1 && <span className="f-breadcrumb__sep">›</span>}
      </span>
    ))}
  </div>
)

/** TabView：多页签内容切换 */
export const TabView = ({ tabs }: { tabs: { name: string; content: ReactNode }[] }) => {
  const [i, setI] = useState(0)
  return (
    <div className="f-tabview">
      <div className="f-tabview__tabs">
        {tabs.map((t, idx) => (
          <button
            key={t.name}
            className="f-tabview__tab"
            data-active={idx === i}
            onClick={() => setI(idx)}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div className="f-tabview__body">{tabs[i].content}</div>
    </div>
  )
}
