/**
 * Qt 控件：MessageBox（dialog.qss + MaskDialogBase）
 *  - 出现：遮罩 200ms InSine 淡入；对话框 0.95→1 缩放 + 淡入（showEvent 200ms InSine）
 *  - 关闭：100ms 淡出后卸载（done() 100ms；fadeOut 动画结束 _onDone）
 * 遮罩 rgba(0,0,0,76/255)；标题 20px；按钮区 #f3f3f3 上边框 #e5e5e5。
 */
import { useEffect, useState } from 'react'
import { PrimaryPushButton, PushButton } from './Button'

interface Props {
  open: boolean
  title: string
  content: string
  yesText?: string
  cancelText?: string
  onYes?: () => void
  onCancel?: () => void
}

export const MessageBox = ({ open, title, content, yesText = '确定', cancelText = '取消', onYes, onCancel }: Props) => {
  const [render, setRender] = useState(open)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    if (open) { setRender(true); setClosing(false) }
    else if (render) { setClosing(true) }   // 进入退场
  }, [open])                               // eslint-disable-line react-hooks/exhaustive-deps

  if (!render) return null

  return (
    <div
      className={`f-dialog-mask ${closing ? 'f-dialog-mask--leave' : 'f-dialog-mask--enter'}`}
      onClick={onCancel}
      onAnimationEnd={e => { if (e.target === e.currentTarget && closing) setRender(false) }}
    >
      <div
        className={`f-dialog ${closing ? 'f-dialog--leave' : 'f-dialog--enter'}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="f-dialog__body">
          <div className="f-dialog__title">{title}</div>
          <div className="f-dialog__content">{content}</div>
        </div>
        {/* QHBoxLayout(spacing=12, margins=24)，两按钮各占 1 份拉伸 */}
        <div className="f-dialog__buttons">
          <PrimaryPushButton onClick={onYes}>{yesText}</PrimaryPushButton>
          <PushButton onClick={onCancel}>{cancelText}</PushButton>
        </div>
      </div>
    </div>
  )
}
