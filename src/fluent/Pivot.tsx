/**
 * Qt 控件：Pivot / SegmentedWidget（pivot.qss）
 *  - Pivot：选中项底部 16×3 圆角 1.5 指示条随选中项滑动（transition 200ms OutQuad）
 *  - SegmentedWidget：白色 pill 选中块随选中项滑动缩放（SlideAnimation 近似 200ms OutQuad）
 */
import { useLayoutEffect, useRef, useState } from 'react'

interface Props {
  items: string[]
  defaultIndex?: number
  onChange?: (index: number) => void
}

export const Pivot = ({ items, defaultIndex = 0, onChange }: Props) => {
  const [index, setIndex] = useState(defaultIndex)
  const refs = useRef<Record<number, HTMLButtonElement | null>>({})
  const [ind, setInd] = useState({ left: 0, width: 16 })

  useLayoutEffect(() => {
    const el = refs.current[index]
    if (el) setInd({ left: el.offsetLeft + el.offsetWidth / 2 - 8, width: 16 })
  }, [index])

  return (
    <div className="f-pivot">
      <div
        className="f-pivot__indicator"
        style={{ transform: `translateX(${ind.left}px)`, width: ind.width }}
      />
      {items.map((it, i) => (
        <button
          key={it}
          ref={el => { refs.current[i] = el }}
          className="f-pivot__item"
          data-selected={i === index}
          onClick={() => { setIndex(i); onChange?.(i) }}
        >
          {it}
        </button>
      ))}
    </div>
  )
}

export const Segmented = ({ items, defaultIndex = 0, onChange }: Props) => {
  const [index, setIndex] = useState(defaultIndex)
  const refs = useRef<Record<number, HTMLButtonElement | null>>({})
  const [pill, setPill] = useState({ left: 0, width: 0 })

  useLayoutEffect(() => {
    const el = refs.current[index]
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
  }, [index])

  return (
    <div className="f-segmented">
      <div
        className="f-segmented__pill"
        style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
      />
      {items.map((it, i) => (
        <button
          key={it}
          ref={el => { refs.current[i] = el }}
          className="f-segmented__item"
          data-selected={i === index}
          onClick={() => { setIndex(i); onChange?.(i) }}
        >
          {it}
        </button>
      ))}
    </div>
  )
}
