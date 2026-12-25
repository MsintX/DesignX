/**
 * Qt 控件：RadioButton（QRadioButton）
 * 指示器 22px（18 + 2px 边框），选中态为主题色圆 + 白色内点（QSS 径向渐变复刻）。
 */
interface Props {
  text: string
  checked: boolean
  disabled?: boolean
  onChange?: () => void
}

export const RadioButton = ({ text, checked, disabled = false, onChange }: Props) => (
  <div
    className="f-radio"
    data-checked={checked}
    data-disabled={disabled}
    onClick={() => !disabled && onChange?.()}
  >
    <span className="f-radio__indicator" />
    <span>{text}</span>
  </div>
)
