/**
 * React-Fluent 文本输入：
 *   LineEdit / PasswordLineEdit / TextEdit / SpinBox
 */
import { useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'

export const LineEdit = ({ width = 200, ...rest }: InputHTMLAttributes<HTMLInputElement> & { width?: number }) => (
  <span className="f-lineedit-wrap" style={{ width }}>
    <input className="f-lineedit" {...rest} />
  </span>
)

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

/** PasswordLineEdit：右侧眼睛切换明文 */
export const PasswordLineEdit = ({ width = 200, ...rest }: InputHTMLAttributes<HTMLInputElement> & { width?: number }) => {
  const [show, setShow] = useState(false)
  return (
    <span className="f-lineedit-wrap f-lineedit-wrap--password" style={{ width }}>
      <input className="f-lineedit" type={show ? 'text' : 'password'} {...rest} />
      <button type="button" className="f-lineedit__toggle" onClick={() => setShow(s => !s)} aria-label="toggle password">
        <EyeIcon />
      </button>
    </span>
  )
}

export const TextEdit = (props: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea className="f-textedit" rows={4} {...props} />
)

/** SpinBox：右侧并排两个 SpinButton */
export const SpinBox = ({ defaultValue = 0, min = -9999, max = 9999 }: { defaultValue?: number; min?: number; max?: number }) => {
  const [value, setValue] = useState(defaultValue)
  const clamp = (v: number) => Math.min(max, Math.max(min, v))
  return (
    <div className="f-spinbox">
      <input
        className="f-lineedit"
        value={value}
        onChange={e => {
          const n = parseInt(e.target.value, 10)
          if (!Number.isNaN(n)) setValue(clamp(n))
          else if (e.target.value === '' || e.target.value === '-') setValue(0)
        }}
      />
      <div className="f-spinbox__btns">
        <button className="f-spinbox__btn" onClick={() => setValue(v => clamp(v + 1))}>▲</button>
        <button className="f-spinbox__btn" onClick={() => setValue(v => clamp(v - 1))}>▼</button>
      </div>
    </div>
  )
}
