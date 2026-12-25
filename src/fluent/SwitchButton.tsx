/**
 * Qt 控件：SwitchButton（switch_button.py）
 * 指示器固定 42×22，滑点 12px，x 从 4 → 24（动画 120ms）。
 * 交互：
 *  - 按下并拖动：滑点随鼠标 x 移动（JS clamp 在指示器内，不超出按钮），实时点亮投影状态；
 *  - 松开：滑点吸附到最近一侧；若几乎没有拖动则视为普通点击，直接切换状态。
 */
import { useEffect, useRef, useState, type PointerEvent } from 'react'

interface Props {
  defaultChecked?: boolean
  disabled?: boolean
  onText?: string
  offText?: string
  onChange?: (checked: boolean) => void
}

const THUMB = 12
const LEFT_OFF = 4                              // 关：滑点 left = 4
const LEFT_ON = 24                             // 开：滑点 left = 24（与 CSS 对齐）
const MID = (LEFT_OFF + LEFT_ON) / 2           // 判定“最近一侧”的中点

export const SwitchButton = ({ defaultChecked = false, disabled = false, onText = 'On', offText = 'Off', onChange }: Props) => {
  const [checked, setChecked] = useState(defaultChecked)
  const [dragging, setDragging] = useState(false)
  const [dragX, setDragX] = useState<number | null>(null)

  const draggingRef = useRef(false)
  const movedRef = useRef(false)
  const startXRef = useRef(0)
  const startLeftRef = useRef(LEFT_OFF)
  const dragXRef = useRef<number | null>(null)
  // 用 ref 读取最新值，避免 window 事件闭包拿到陈旧状态
  const checkedRef = useRef(checked)
  const onChangeRef = useRef(onChange)
  checkedRef.current = checked
  onChangeRef.current = onChange

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    draggingRef.current = true
    movedRef.current = false
    startXRef.current = e.clientX
    startLeftRef.current = checkedRef.current ? LEFT_ON : LEFT_OFF
    dragXRef.current = startLeftRef.current
    setDragging(true)
    setDragX(startLeftRef.current)
  }

  // 全局监听：拖动过程中即使指针移出控件也能继续，松开即结束
  useEffect(() => {
    const move = (e: globalThis.PointerEvent) => {
      if (!draggingRef.current) return
      const dx = e.clientX - startXRef.current
      if (Math.abs(dx) > 2) movedRef.current = true
      const x = Math.max(LEFT_OFF, Math.min(LEFT_ON, startLeftRef.current + dx))
      dragXRef.current = x
      setDragX(x)
    }
    const up = () => {
      if (!draggingRef.current) return
      draggingRef.current = false
      const x = dragXRef.current
      // 拖动过：按滑点位置就近吸附；未拖动（普通点击）：切换
      const next = movedRef.current ? (x != null && x > MID) : !checkedRef.current
      dragXRef.current = null
      setDragX(null)
      setDragging(false)
      if (next !== checkedRef.current) {
        checkedRef.current = next
        setChecked(next)
        onChangeRef.current?.(next)
      }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  // 拖动中投影为“开”时滑点提前点亮为白
  const dragOn = dragX != null && dragX > MID

  return (
    <div
      className={`f-switch${dragging ? ' f-switch--dragging' : ''}`}
      data-checked={checked}
      data-disabled={disabled}
      data-drag-on={dragOn ? 'true' : 'false'}
      onPointerDown={onPointerDown}
    >
      <span className="f-switch__indicator">
        <span
          className="f-switch__slider"
          style={dragX != null ? { left: dragX } : undefined}
        />
      </span>
      <span className="f-switch__label">{checked ? onText : offText}</span>
    </div>
  )
}
