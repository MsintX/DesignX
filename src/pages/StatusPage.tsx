import { GalleryPage, Section, ExampleCard } from './GalleryPage'
import { ProgressBar, IndeterminateProgressBar, ProgressRing, IndeterminateProgressRing } from '../fluent/Progress'
import { InfoBar, InfoBadge, DotInfoBadge, ToolTipWrapper } from '../fluent/InfoBar'
import { PushButton } from '../fluent/Button'

export default function StatusPage() {
  return (
    <GalleryPage title="Status & info" caption="react-fluent — 进度条 / 进度环 / 提示条 / 徽标 / 工具提示">
      <Section title="ProgressBar">
        <ExampleCard title="Shows the progress on a task" code={`<ProgressBar value={60} />`}>
          <ProgressBar value={60} />
        </ExampleCard>
        <ExampleCard title="An indeterminate progress bar" code={`<IndeterminateProgressBar />`}>
          <IndeterminateProgressBar />
        </ExampleCard>
      </Section>

      <Section title="ProgressRing">
        <ExampleCard title="A circular progress indicator" code={`<ProgressRing value={70} showText />`}>
          <ProgressRing value={70} showText />
        </ExampleCard>
        <ExampleCard title="An indeterminate progress ring" code={`<IndeterminateProgressRing />`}>
          <IndeterminateProgressRing />
        </ExampleCard>
      </Section>

      <Section title="InfoBar">
        <ExampleCard title="An inline message for app-wide status" code={`<InfoBar type="info" title="Title" content="This is an info bar" duration={-1} />`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
            <InfoBar type="info" title="Title" content="This is an info bar" duration={-1} />
            <InfoBar type="success" title="Done" content="Operation completed successfully" duration={-1} />
            <InfoBar type="warning" title="Warning" content="Something needs your attention" duration={-1} />
            <InfoBar type="error" title="Error" content="Operation failed" duration={-1} />
          </div>
        </ExampleCard>
      </Section>

      <Section title="InfoBadge">
        <ExampleCard title="A non-intrusive UI to display notifications" code={`<InfoBadge value={9} />\n<DotInfoBadge level="error" />`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <InfoBadge value={9} />
            <InfoBadge value={99} level="success" />
            <DotInfoBadge level="error" />
            <DotInfoBadge level="warning" />
          </div>
        </ExampleCard>
      </Section>

      <Section title="ToolTip">
        <ExampleCard title="Displays information for an element in a pop-up" code={`<ToolTipWrapper tip="This is a tooltip">\n  <PushButton>Hover me</PushButton>\n</ToolTipWrapper>`}>
          <ToolTipWrapper tip="This is a tooltip">
            <PushButton>Hover me</PushButton>
          </ToolTipWrapper>
        </ExampleCard>
      </Section>
    </GalleryPage>
  )
}
