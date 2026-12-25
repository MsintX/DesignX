/**
 * React-Fluent 集合视图：ListView / TableView / TreeView / FlipView / ImageLabel
 */
import { useState, type ReactNode } from 'react'

interface ListItem {
  icon?: ReactNode
  title: string
  subtitle?: string
}

/** ListView：纵向列表 */
export const ListView = ({ items, onSelect }: { items: ListItem[]; onSelect?: (index: number) => void }) => (
  <div className="f-listview">
    {items.map((it, idx) => (
      <div key={idx} className="f-listview__item" onClick={() => onSelect?.(idx)}>
        {it.icon && <span className="f-listview__icon">{it.icon}</span>}
        <span className="f-listview__text">
          <span className="f-listview__title">{it.title}</span>
          {it.subtitle && <span className="f-listview__sub">{it.subtitle}</span>}
        </span>
      </div>
    ))}
  </div>
)

/** TableView：行列数据表 */
export const TableView = ({ columns, rows }: { columns: string[]; rows: ReactNode[][] }) => (
  <div className="f-tableview">
    <table>
      <thead>
        <tr>{columns.map(c => <th key={c}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  </div>
)

interface TreeNode { title: string; children?: TreeNode[] }

const TreeItem = ({ node, depth, expanded, toggle }: {
  node: TreeNode; depth: number; expanded: Set<string>; toggle: (k: string) => void
}) => {
  const key = node.title + depth
  const has = !!node.children?.length
  const open = expanded.has(key)
  return (
    <>
      <div
        className="f-tree__item"
        style={{ paddingLeft: 12 + depth * 18 }}
        onClick={() => has && toggle(key)}
      >
        {has && <span className="f-tree__caret" data-open={open}>{open ? '▾' : '▸'}</span>}
        <span className="f-tree__title">{node.title}</span>
      </div>
      {has && open && node.children!.map((c, i) => (
        <TreeItem key={i} node={c} depth={depth + 1} expanded={expanded} toggle={toggle} />
      ))}
    </>
  )
}

/** TreeView：可展开折叠的层级树 */
export const TreeView = ({ data }: { data: TreeNode[] }) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const toggle = (k: string) =>
    setExpanded(prev => {
      const n = new Set(prev)
      n.has(k) ? n.delete(k) : n.add(k)
      return n
    })
  return (
    <div className="f-tree">
      {data.map((n, i) => <TreeItem key={i} node={n} depth={0} expanded={expanded} toggle={toggle} />)}
    </div>
  )
}

/** FlipView：翻页轮播 */
export const FlipView = ({ items, height = 200 }: { items: ReactNode[]; height?: number }) => {
  const [i, setI] = useState(0)
  const go = (d: number) => setI((i + d + items.length) % items.length)
  return (
    <div className="f-flipview" style={{ height }}>
      <div className="f-flipview__stage">{items[i]}</div>
      <button className="f-flipview__nav f-flipview__nav--prev" onClick={() => go(-1)}>‹</button>
      <button className="f-flipview__nav f-flipview__nav--next" onClick={() => go(1)}>›</button>
      <div className="f-flipview__dots">
        {items.map((_, idx) => (
          <span key={idx} className="f-flipview__dot" data-active={idx === i} onClick={() => setI(idx)} />
        ))}
      </div>
    </div>
  )
}

/** ImageLabel：圆角图片/占位 */
export const ImageLabel = ({ src, text, height = 120 }: { src?: string; text?: string; height?: number }) => (
  <div className="f-imagelabel" style={{ height }}>
    {src
      ? <img src={src} alt={text ?? ''} />
      : <div className="f-imagelabel__ph">{text}</div>}
  </div>
)
