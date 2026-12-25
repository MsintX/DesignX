import { useState } from 'react'
import { GalleryPage, Section, ExampleCard } from './GalleryPage'
import { Pivot, Segmented } from '../fluent/Pivot'
import { BreadcrumbBar } from '../fluent/Nav'
import { TabView } from '../fluent/Nav'

export default function NavigationPage() {
  const [pivotIdx, setPivotIdx] = useState(0)
  const [segIdx, setSegIdx] = useState(0)
  const [crumb, setCrumb] = useState(-1)

  const songs = ['Song 1', 'Song 2', 'Song 3']
  return (
    <GalleryPage title="Navigation" caption="react-fluent — 选项卡 / 分段 / 面包屑 / 多页签">
      <Section title="Pivot">
        <ExampleCard title="Presents information from different sources in a tabbed view" code={`<Pivot items={['Song', 'Album', 'Artist']} onChange={setPivotIdx} />\n\n/* 当前选中：{songs[pivotIdx]} */`}>
          <div>
            <Pivot items={['Song', 'Album', 'Artist']} onChange={setPivotIdx} />
            <BodyLabel style={{ marginTop: 12, color: 'var(--f-text-2)' }}>{songs[pivotIdx]}</BodyLabel>
          </div>
        </ExampleCard>
      </Section>

      <Section title="Segmented">
        <ExampleCard title="A segmented control with a sliding indicator" code={`<Segmented items={['Song', 'Album', 'Artist']} onChange={setSegIdx} />`}>
          <Segmented items={['Song', 'Album', 'Artist']} onChange={setSegIdx} />
        </ExampleCard>
      </Section>

      <Section title="BreadcrumbBar">
        <ExampleCard title="Shows the trail of navigation taken to the current location" code={`<BreadcrumbBar items={['Home', 'Library', 'Music']} onSelect={setCrumb} />`}>
          <BreadcrumbBar items={['Home', 'Library', 'Music']} onSelect={setCrumb} />
        </ExampleCard>
      </Section>

      <Section title="TabView">
        <ExampleCard title="Presents information from different sources in tabbed pages" code={`<TabView tabs={[\n  { name: 'Tab 1', content: <div>Content 1</div> },\n  { name: 'Tab 2', content: <div>Content 2</div> },\n]} />`}>
          <div style={{ width: '100%', maxWidth: 420 }}>
            <TabView tabs={[
              { name: 'Tab 1', content: <div style={{ color: 'var(--f-text-2)' }}>Content of the first tab.</div> },
              { name: 'Tab 2', content: <div style={{ color: 'var(--f-text-2)' }}>Content of the second tab.</div> },
              { name: 'Tab 3', content: <div style={{ color: 'var(--f-text-2)' }}>Content of the third tab.</div> },
            ]} />
          </div>
        </ExampleCard>
      </Section>
    </GalleryPage>
  )
}

const BodyLabel = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <div style={{ fontSize: 14, color: 'var(--f-text)', ...style }}>{children}</div>
)
