import { useRef, useState } from 'react'
import { GalleryPage, Section, ExampleCard } from './GalleryPage'
import { MessageBox } from '../fluent/Dialog'
import { Flyout, TeachingTip } from '../fluent/Flyout'
import { PushButton, PrimaryPushButton } from '../fluent/Button'

export default function DialogPage() {
  const [boxOpen, setBoxOpen] = useState(false)
  const [flyout, setFlyout] = useState(false)
  const [tip, setTip] = useState(false)

  const flyoutAnchor = useRef<HTMLSpanElement>(null)
  const tipAnchor = useRef<HTMLSpanElement>(null)

  return (
    <GalleryPage title="Dialogs" caption="react-fluent — 对话框 / 浮层 / 引导提示">
      <Section title="MessageBox">
        <ExampleCard title="A message dialog with mask" code={`<PushButton onClick={() => setOpen(true)}>Open dialog</PushButton>\n\n<MessageBox\n  open={open}\n  title="Title"\n  content="This is a message dialog"\n  onYes={() => setOpen(false)}\n  onCancel={() => setOpen(false)}\n/>`}>
          <div>
            <PushButton onClick={() => setBoxOpen(true)}>Open dialog</PushButton>
            <MessageBox
              open={boxOpen}
              title="Title"
              content="This is a message dialog with a mask overlay."
              onYes={() => setBoxOpen(false)}
              onCancel={() => setBoxOpen(false)}
            />
          </div>
        </ExampleCard>
      </Section>

      <Section title="Flyout">
        <ExampleCard title="Shows contextual information and enables user interaction" code={`<span ref={anchorRef}>\n  <PushButton>Show flyout</PushButton>\n</span>\n<Flyout anchor={anchorRef.current} open={show} type="dropdown" onClose={() => setShow(false)}>\n  Flyout content\n</Flyout>`}>
          <span ref={flyoutAnchor}>
            <PushButton onClick={() => setFlyout(o => !o)}>Show flyout</PushButton>
          </span>
          <Flyout anchor={flyoutAnchor.current} open={flyout} type="dropdown" onClose={() => setFlyout(false)} content="Flyout content goes here." />
        </ExampleCard>
      </Section>

      <Section title="TeachingTip">
        <ExampleCard title="A content-rich flyout for guiding users" code={`<span ref={anchorRef}>\n  <PushButton>Show teaching tip</PushButton>\n</span>\n<TeachingTip\n  anchor={anchorRef.current}\n  open={show}\n  title="Title"\n  content="Helpful guidance message."\n  actionText="Got it"\n  onClose={() => setShow(false)}\n/>`}>
          <span ref={tipAnchor}>
            <PushButton onClick={() => setTip(o => !o)}>Show teaching tip</PushButton>
          </span>
          <TeachingTip
            anchor={tipAnchor.current}
            open={tip}
            title="Title"
            content="This is a teaching tip that guides the user."
            actionText="Got it"
            onClose={() => setTip(false)}
          />
        </ExampleCard>
      </Section>
    </GalleryPage>
  )
}
