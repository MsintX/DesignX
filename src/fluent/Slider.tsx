/**
 * Qt 控件：Slider（slider.qss + components/widgets/slider.py）
 * 轨道 4px 圆角 2；手柄 22px 白底带 1px 边框，内点主题色，
 * normal/hover/pressed 内点直径 ≈11/13/9px（径向渐变 stop 换算）。
 */
import { useRef, useState, useCallback } from 'react'

interface Props {
  min?: number
  max?: number
  defaultValue?: number
  disabled?: boolean
  width?: number
  onChange?: (v: number) => void
}

export const Slider = ({ min = 0, max = 100, defaultValue = 30, disabled = false, width = 200, onChange }: Props) => {
  const [value, setValue] = useState(defaultValue)
  const [pressed, setPressed] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  const pct = (value - min) / (max - min)

  const updateFromEvent = useCallback((clientX: number) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    const v = Math.round(min + ratio * (max - min))
    setValue(v)
    onChange?.(v)
  }, [min, max, onChange])

  const onPointerDown = (e: React.PointerEvent) => {
    if (disabled) return
    setPressed(true)
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
    updateFromEvent(e.clientX)
  }

  return (
    <div
      ref={trackRef}
      className="f-slider"
      style={{ width }}
      data-pressed={pressed}
      data-disabled={disabled}
      onPointerDown={onPointerDown}
      onPointerMove={e => pressed && updateFromEvent(e.clientX)}
      onPointerUp={() => setPressed(false)}
    >
      <div className="f-slider__groove" />
      <div className="f-slider__passed" style={{ width: `${pct * 100}%` }} />
      <div className="f-slider__handle" style={{ left: `${pct * 100}%` }} />
    </div>
  )
}
