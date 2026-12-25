/**
 * DatePicker：对标 PyQt qfluentwidgets/components/widgets/date_time_picker.py 的 DatePicker / CalendarPicker。
 * - 触发区显示 yyyy-MM-dd；点击弹出日历弹层（portal 渲染避免被 StackedWidget overflow 裁剪）。
 * - 头部 ◀年 ◀月 | 年 月 | 月▶ 年▶；周日起始；选中态用主题色。
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'

interface DatePickerProps {
  value?: Date
  defaultValue?: Date
  onChange?: (d: Date) => void
  placeholder?: string
  style?: CSSProperties
}

const WEEK = ['日', '一', '二', '三', '四', '五', '六']
const pad = (n: number) => (n < 10 ? '0' + n : '' + n)
const fmt = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const DatePicker = ({ value, defaultValue, onChange, placeholder = '选择日期', style }: DatePickerProps) => {
  const [open, setOpen] = useState(false)
  const [internal, setInternal] = useState<Date>(value ?? defaultValue ?? new Date())
  const selected = value ?? internal
  const [view, setView] = useState({ y: selected.getFullYear(), m: selected.getMonth() })
  const ref = useRef<HTMLDivElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ left: number; top: number; above: boolean }>({ left: 0, top: 0, above: false })

  useEffect(() => { setView({ y: selected.getFullYear(), m: selected.getMonth() }) }, [selected])

  // 打开时根据真实高度决定向下/向上弹出（贴近底部翻转为上方）；滚动、缩放时同步重算
  useLayoutEffect(() => {
    if (!open) return
    const reposition = () => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const ph = popupRef.current?.offsetHeight ?? 280
      // 下方空间不足且上方空间足够 → 向上弹出
      const placeAbove = r.bottom + ph > window.innerHeight && r.top > ph
      setPos(placeAbove
        ? { left: r.left, top: Math.max(4, r.top - ph - 4), above: true }
        : { left: r.left, top: r.bottom + 4, above: false })
    }
    reposition()
    // 外部点击关闭：弹层本身（portal）也视为内部，否则 mousedown 会先卸载弹层导致点日期无反应
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node
      if (ref.current?.contains(t) || popupRef.current?.contains(t)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    window.addEventListener('scroll', reposition, true)
    window.addEventListener('resize', reposition)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      window.removeEventListener('scroll', reposition, true)
      window.removeEventListener('resize', reposition)
    }
  }, [open])

  const pick = (day: number) => {
    const next = new Date(view.y, view.m, day)
    if (value === undefined) setInternal(next)
    onChange?.(next)
    setOpen(false)
  }

  // 6×7 网格
  const firstDay = new Date(view.y, view.m, 1).getDay()
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate()
  const cells: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)

  const today = new Date()
  const isToday = (d: number) =>
    view.y === today.getFullYear() && view.m === today.getMonth() && d === today.getDate()
  const isSelected = (d: number) =>
    view.y === selected.getFullYear() && view.m === selected.getMonth() && d === selected.getDate()

  return (
    <div className="f-datepicker" ref={ref} style={style}>
      <button
        type="button"
        className="f-datepicker__field"
        data-open={open}
        onClick={() => setOpen(o => !o)}
      >
        <span className={value || defaultValue || open ? 'f-datepicker__text' : 'f-datepicker__placeholder'}>
          {open || value || defaultValue ? fmt(selected) : placeholder}
        </span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M2.5 6.5h11M5.5 2v2M10.5 2v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
      {open && createPortal(
        <div
          ref={popupRef}
          className="f-datepicker__popup"
          data-above={pos.above}
          style={{ left: pos.left, top: pos.top }}
        >
          <div className="f-datepicker__header">
            <div style={{ display: 'flex', gap: 2 }}>
              <button className="f-datepicker__nav" title="上一年" onClick={() => setView(v => ({ ...v, y: v.y - 1 }))}>«</button>
              <button className="f-datepicker__nav" title="上一月" onClick={() => setView(v => v.m === 0 ? { y: v.y - 1, m: 11 } : { ...v, m: v.m - 1 })}>‹</button>
            </div>
            <span className="f-datepicker__title">{view.y} 年 {view.m + 1} 月</span>
            <div style={{ display: 'flex', gap: 2 }}>
              <button className="f-datepicker__nav" title="下一月" onClick={() => setView(v => v.m === 11 ? { y: v.y + 1, m: 0 } : { ...v, m: v.m + 1 })}>›</button>
              <button className="f-datepicker__nav" title="下一年" onClick={() => setView(v => ({ ...v, y: v.y + 1 }))}>»</button>
            </div>
          </div>
          <div className="f-datepicker__week">
            {WEEK.map(w => <span key={w}>{w}</span>)}
          </div>
          <div className="f-datepicker__grid">
            {cells.map((d, i) => (
              <button
                key={i}
                className="f-datepicker__day"
                data-empty={d === null}
                data-today={d !== null && isToday(d)}
                data-selected={d !== null && isSelected(d)}
                disabled={d === null}
                onClick={() => d !== null && pick(d)}
              >
                {d ?? ''}
              </button>
            ))}
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
