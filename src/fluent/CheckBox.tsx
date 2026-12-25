/**
 * React-Fluent 复选框：CheckBox（2 态 / 3 态）
 * 指示器圆角 4.5，选中态主题色填充 + 勾；三态显示短横。
 */
import { useState } from 'react'
import { AcceptIcon } from './icons'

interface Props {
  text?: string
  defaultChecked?: boolean
  /** 三态：循环 未选 → 部分 → 已选 */
  tristate?: boolean
  disabled?: boolean
  onChange?: (state: boolean | 'partial') => void
}

export const CheckBox = ({ text, defaultChecked = false, tristate = false, disabled = false, onChange }: Props) => {
  const [state, setState] = useState<boolean | 'partial'>(defaultChecked ? true : false)

  const next = () => {
    if (disabled) return
    let s: boolean | 'partial'
    if (tristate) s = state === false ? 'partial' : state === 'partial' ? true : false
    else s = !state
    setState(s)
    onChange?.(s)
  }

  return (
    <div
      className="f-checkbox"
      data-checked={state === true}
      data-partial={state === 'partial'}
      data-disabled={disabled}
      onClick={next}
    >
      <span className="f-checkbox__box">
        {state === true && <AcceptIcon />}
        {state === 'partial' && <span className="f-checkbox__dash" />}
      </span>
      {text && <span>{text}</span>}
    </div>
  )
}
