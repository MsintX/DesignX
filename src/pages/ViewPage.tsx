import { GalleryPage, Section, ExampleCard } from './GalleryPage'
import { Card, HeaderCard } from '../fluent/Card'
import { ListView, TableView, TreeView, FlipView, ImageLabel } from '../fluent/CollectionView'
import { SearchIcon } from '../fluent/icons'

export default function ViewPage() {
  return (
    <GalleryPage title="View" caption="react-fluent — 卡片 / 列表 / 表格 / 树 / 翻页 / 图片">
      <Section title="Card">
        <ExampleCard title="A clickable card" code={`<Card clickable>\n  <div style={{ padding: 16 }}>Gallery</div>\n</Card>`}>
          <Card clickable style={{ width: 200 }}>
            <div style={{ padding: 16 }}>
              <div style={{ fontWeight: 600 }}>Gallery</div>
              <div style={{ fontSize: 12, color: 'var(--f-text-3)' }}>react-fluent.com</div>
            </div>
          </Card>
        </ExampleCard>
        <ExampleCard title="An elevated card" code={`<Card elevated style={{ width: 168, height: 176 }} />`}>
          <Card elevated style={{ width: 168, height: 176 }} />
        </ExampleCard>
        <ExampleCard title="A header card" code={`<HeaderCard title="基本信息">\n  NeoOCR 是一款高效的 OCR 软件\n</HeaderCard>`}>
          <HeaderCard title="基本信息" style={{ width: '100%', maxWidth: 600 }}>
            NeoOCR 是一款高效的 OCR 软件，支持数十种语言的文字识别。
          </HeaderCard>
        </ExampleCard>
      </Section>

      <Section title="ListView">
        <ExampleCard title="A control that presents a collection of items in a vertical list" code={`<ListView items={[\n  { icon: <SearchIcon />, title: 'Song 1', subtitle: 'Artist A' },\n  { title: 'Song 2', subtitle: 'Artist B' },\n]} />`}>
          <ListView items={[
            { icon: <SearchIcon />, title: 'Song 1', subtitle: 'Artist A' },
            { title: 'Song 2', subtitle: 'Artist B' },
            { title: 'Song 3', subtitle: 'Artist C' },
          ]} />
        </ExampleCard>
      </Section>

      <Section title="TableView">
        <ExampleCard title="Displays a collection of data in rows and columns" code={`<TableView\n  columns={['Name', 'Age', 'City']}\n  rows={[['Alice', 18, 'Shanghai'], ['Bob', 21, 'Beijing']]}\n/>`}>
          <div style={{ width: '100%', maxWidth: 420 }}>
            <TableView
              columns={['Name', 'Age', 'City']}
              rows={[['Alice', 18, 'Shanghai'], ['Bob', 21, 'Beijing'], ['Cindy', 20, 'Guangzhou']]}
            />
          </div>
        </ExampleCard>
      </Section>

      <Section title="TreeView">
        <ExampleCard title="A hierarchical list with expanding and collapsing nodes" code={`<TreeView data={[\n  { title: 'Music', children: [{ title: 'Pop' }, { title: 'Rock' }] },\n  { title: 'Video' },\n]} />`}>
          <TreeView data={[
            { title: 'Music', children: [{ title: 'Pop' }, { title: 'Rock', children: [{ title: 'Classic Rock' }] }] },
            { title: 'Video', children: [{ title: 'Movie' }, { title: 'Cartoon' }] },
            { title: 'Picture' },
          ]} />
        </ExampleCard>
      </Section>

      <Section title="FlipView">
        <ExampleCard title="Presents a collection of items that the user can flip through" code={`<FlipView items={[<div>1</div>, <div>2</div>, <div>3</div>]} />`}>
          <div style={{ width: '100%', maxWidth: 360 }}>
            <FlipView height={160} items={[
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#009faa,#5ec8d0)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>1</div>,
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#8b5cf6,#c4b5fd)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>2</div>,
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#f59e0b,#fcd34d)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>3</div>,
            ]} />
          </div>
        </ExampleCard>
      </Section>

      <Section title="ImageLabel">
        <ExampleCard title="Displays an image with rounded corners" code={`<ImageLabel text="Cover" height={120} />`}>
          <div style={{ width: '100%', maxWidth: 360 }}>
            <ImageLabel text="Cover" height={120} />
          </div>
        </ExampleCard>
      </Section>
    </GalleryPage>
  )
}
