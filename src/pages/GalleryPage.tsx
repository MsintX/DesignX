/** Gallery 页面骨架：TitleLabel(28) + CaptionLabel(12) + 可滚动内容区 */
import type { ReactNode } from 'react'

export const GalleryPage = ({ title, caption, children }: { title: string; caption: string; children: ReactNode }) => (
  <div className="g-page">
    <div className="g-page__title">{title}</div>
    <div className="g-page__caption">{caption}</div>
    <div className="g-page__body f-scroll">{children}</div>
  </div>
)

/** 分区标题 + 一组示例卡片 */
export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <div className="g-section-title">{title}</div>
    <div className="g-section">{children}</div>
  </>
)

/**
 * 示例卡片：对标 PyQt gallery 的 ExampleCard —— 标题 + 演示区 + “Web 调用代码”。
 * code 传入实际渲染该示例所用的 JSX 文本（不是底层控件的源码）。
 */
export const ExampleCard = ({ title, code, children }: { title: string; code: string; children: ReactNode }) => (
  <div className="f-example">
    <div className="f-example__title">{title}</div>
    <div className="f-example__frame">{children}</div>
    <details className="f-example__code">
      <summary>Web 调用代码</summary>
      <pre><code>{code}</code></pre>
    </details>
  </div>
)
