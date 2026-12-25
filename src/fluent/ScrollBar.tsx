/**
 * Qt 控件：滚动条（scroll_bar.py）
 *  - ScrollBarGroove / ScrollBarHandle：opacity 150ms 淡入淡出（fadeIn/fadeOut）
 *  - 悬停区域或滚动时显示，离开后隐藏
 *  - 原生滚动条隐藏，使用自绘细滚动条（handle 3px 胶囊）
 */
import { useRef, useState, type ReactNode, useEffect } from 'react'

export const ScrollArea = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  const viewRef = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(true)
  const [metrics, setMetrics] = useState({ top: 0, height: 40 })
  const hideTimer = useRef<number | undefined>(undefined)

  const update = () => {
    const v = viewRef.current
    if (!v) return
    const { scrollTop, scrollHeight, clientHeight } = v
    if (scrollHeight <= clientHeight) { setMetrics({ top: 0, height: clientHeight }); return }
    const h = Math.max(24, (clientHeight * clientHeight) / scrollHeight)
    const top = (scrollTop * (clientHeight - h)) / (scrollHeight - clientHeight)
    setMetrics({ top, height: h })
  }

  useEffect(() => {
    update()
    const v = viewRef.current
    if (!v) return
    const onScroll = () => {
      update()
      setShow(true)
      clearTimeout(hideTimer.current)
      hideTimer.current = window.setTimeout(() => setShow(false), 800)
    }
    v.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      v.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
      clearTimeout(hideTimer.current)
    }
  }, [])

  return (
    <div
      className={`f-scrollarea ${className}`}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <div ref={viewRef} className="f-scrollarea__view">{children}</div>
      <div className="f-scrollbar" data-show={show}>
        <div className="f-scrollbar__groove" style={{ position: 'relative', height: '100%' }}>
          <div className="f-scrollbar__handle" style={{ top: metrics.top, height: metrics.height }} />
        </div>
      </div>
    </div>
  )
}
