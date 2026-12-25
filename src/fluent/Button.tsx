/**
 * React-Fluent 按钮集合：
 *   PushButton / PrimaryPushButton / ToolButton / PrimaryToolButton /
 *   TransparentPushButton / TransparentToolButton / HyperlinkButton /
 *   ToggleButton / ToggleToolButton / PillPushButton / PillToolButton /
 *   DropDownPushButton / DropDownToolButton / SplitButton / SplitToolButton
 */
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { ChevronDownIcon } from './icons'
import { FloatingMenu } from './Menu'

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { icon?: ReactNode }

/** PushButton */
export const PushButton = ({ icon, children, className = '', ...rest }: BtnProps) => (
  <button className={`f-btn ${className}`} {...rest}>
    {icon}{children}
  </button>
)

/** PrimaryPushButton */
export const PrimaryPushButton = ({ icon, children, className = '', ...rest }: BtnProps) => (
  <button className={`f-btn f-btn--primary ${className}`} {...rest}>
    {icon}{children}
  </button>
)

/** TransparentPushButton */
export const TransparentPushButton = ({ icon, children, className = '', ...rest }: BtnProps) => (
  <button className={`f-btn f-btn--transparent ${className}`} {...rest}>
    {icon}{children}
  </button>
)

/** HyperlinkButton */
export const HyperlinkButton = ({ children, className = '', ...rest }: BtnProps) => (
  <button className={`f-btn f-btn--hyperlink ${className}`} {...rest}>{children}</button>
)

/** ToolButton：仅图标 */
export const ToolButton = ({ icon, className = '', ...rest }: BtnProps) => (
  <button className={`f-btn f-btn--tool ${className}`} {...rest}>{icon}</button>
)

/** PrimaryToolButton */
export const PrimaryToolButton = ({ icon, className = '', ...rest }: BtnProps) => (
  <button className={`f-btn f-btn--tool f-btn--primary ${className}`} {...rest}>{icon}</button>
)

/** TransparentToolButton */
export const TransparentToolButton = ({ icon, className = '', ...rest }: BtnProps) => (
  <button className={`f-btn f-btn--tool f-btn--transparent ${className}`} {...rest}>{icon}</button>
)

/** ToggleButton：checkable，选中套用 Primary 配色 */
export const ToggleButton = ({ children, defaultChecked = false, ...rest }: BtnProps & { defaultChecked?: boolean }) => {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <button
      className="f-btn f-btn--toggle"
      data-checked={checked}
      onClick={() => setChecked(!checked)}
      {...rest}
    >
      {children}
    </button>
  )
}

/** ToggleToolButton */
export const ToggleToolButton = ({ icon, defaultChecked = false, ...rest }: BtnProps & { defaultChecked?: boolean }) => {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <button
      className="f-btn f-btn--tool f-btn--toggle"
      data-checked={checked}
      onClick={() => setChecked(!checked)}
      {...rest}
    >
      {icon}
    </button>
  )
}

/** PillPushButton：胶囊型 checkable 按钮 */
export const PillPushButton = ({ children, defaultChecked = false, ...rest }: BtnProps & { defaultChecked?: boolean }) => {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <button
      className="f-btn f-btn--pill"
      data-checked={checked}
      onClick={() => setChecked(!checked)}
      {...rest}
    >
      {children}
    </button>
  )
}

/** PillToolButton：胶囊型图标 checkable 按钮 */
export const PillToolButton = ({ icon, defaultChecked = false, ...rest }: BtnProps & { defaultChecked?: boolean }) => {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <button
      className="f-btn f-btn--pill f-btn--tool"
      data-checked={checked}
      onClick={() => setChecked(!checked)}
      {...rest}
    >
      {icon}
    </button>
  )
}

/** DropDownPushButton：右侧含下拉箭头 */
export const DropDownPushButton = ({ children, ...rest }: BtnProps) => (
  <button className="f-btn f-btn--dropdown" {...rest}>
    {children}
    <span className="f-btn__chevron"><ChevronDownIcon /></span>
  </button>
)

/** DropDownToolButton：图标 + 下拉箭头 */
export const DropDownToolButton = ({ icon, ...rest }: BtnProps) => (
  <button className="f-btn f-btn--tool f-btn--dropdown" {...rest}>
    {icon}
    <span className="f-btn__chevron"><ChevronDownIcon /></span>
  </button>
)

/** SplitButton：主按钮 + 下拉箭头（弹出菜单） */
export const SplitButton = ({ children, items = [], onSelect, icon, ...rest }: BtnProps & {
  items?: string[]; onSelect?: (index: number) => void
}) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])
  return (
    <div className="f-split" ref={ref}>
      <button className="f-btn f-btn--split-main" {...rest}>{icon}{children}</button>
      <button className="f-btn f-btn--split-caret" onClick={() => setOpen(o => !o)}>
        <ChevronDownIcon />
      </button>
      {open && <FloatingMenu anchor={ref.current} items={items} onSelect={(i) => { onSelect?.(i); setOpen(false) }} />}
    </div>
  )
}

/** SplitToolButton：图标主按钮 + 下拉箭头 */
export const SplitToolButton = ({ icon, items = [], onSelect, ...rest }: BtnProps & {
  items?: string[]; onSelect?: (index: number) => void
}) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])
  return (
    <div className="f-split" ref={ref}>
      <button className="f-btn f-btn--tool f-btn--split-main" {...rest}>{icon}</button>
      <button className="f-btn f-btn--tool f-btn--split-caret" onClick={() => setOpen(o => !o)}>
        <ChevronDownIcon />
      </button>
      {open && <FloatingMenu anchor={ref.current} items={items} onSelect={(i) => { onSelect?.(i); setOpen(false) }} />}
    </div>
  )
}
