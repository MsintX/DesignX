/**
 * Qt 控件：ProgressBar / IndeterminateProgressBar（progress_bar.py，固定高 4px）
 *          ProgressRing / IndeterminateProgressRing（progress_ring.py，100×100 描边 6）
 *
 * 动画：
 *  - ProgressBar.val 150ms 默认 OutCubic（ani 150ms）
 *  - Indeterminate：short 833ms linear、long 1167ms OutQuad + 785ms 延迟（见 fluent.css）
 *  - ProgressRing.val 150ms OutCubic 过渡（.f-ring__arc）
 *  - IndeterminateProgressRing：2000ms loop（startAngle 0→1080，span 0→180→0）
 */
interface BarProps {
  value?: number
  state?: 'normal' | 'paused' | 'error'
  width?: number
}

export const ProgressBar = ({ value = 0, state = 'normal', width = 200 }: BarProps) => (
  <div className="f-progress" style={{ width }}>
    <div className="f-progress__track" />
    <div className="f-progress__bar" data-state={state} style={{ width: `${value}%` }} />
  </div>
)

export const IndeterminateProgressBar = ({ width = 200 }: { width?: number }) => (
  <div className="f-progress f-progress--indeterminate" style={{ width }}>
    <div className="f-progress__short" />
    <div className="f-progress__long" />
  </div>
)

/** ProgressRing：SVG 复刻 drawArc（起点 90°，逆时针 → rotate(-90) + 顺时针） */
export const ProgressRing = ({ value = 0, size = 100, strokeWidth = 6, showText = false }: {
  value?: number; size?: number; strokeWidth?: number; showText?: boolean
}) => {
  const r = (size - strokeWidth) / 2
  const c = 2 * Math.PI * r
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* 背景圆：rgba(0,0,0,34/255) */}
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke="rgba(0,0,0,0.133)" strokeWidth={strokeWidth} />
        <circle className="f-ring__arc" cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke="var(--theme-primary)" strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      {showText && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
          {value}%
        </div>
      )}
    </div>
  )
}

export const IndeterminateProgressRing = ({ size = 80, strokeWidth = 6 }: { size?: number; strokeWidth?: number }) => {
  const r = (size - strokeWidth) / 2
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} style={{ animation: 'f-ring-rotate 2s linear infinite' }}>
      <style>{`
        @keyframes f-ring-rotate { to { transform: rotate(360deg); } }
        @keyframes f-ring-dash {
          0%   { stroke-dasharray: ${0.02 * c} ${c}; stroke-dashoffset: 0; }
          50%  { stroke-dasharray: ${0.65 * c} ${c}; stroke-dashoffset: ${-0.15 * c}; }
          100% { stroke-dasharray: ${0.02 * c} ${c}; stroke-dashoffset: ${-c}; }
        }
      `}</style>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="var(--theme-primary)" strokeWidth={strokeWidth} strokeLinecap="round"
        style={{ animation: 'f-ring-dash 2s ease-in-out infinite' }} />
    </svg>
  )
}
