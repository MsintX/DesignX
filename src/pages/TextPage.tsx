import { GalleryPage, Section, ExampleCard } from './GalleryPage'
import { LineEdit, PasswordLineEdit, TextEdit, SpinBox } from '../fluent/LineEdit'
import { HyperlinkLabel } from '../fluent/Label'

export default function TextPage() {
  return (
    <GalleryPage title="Text" caption="react-fluent — 单行 / 密码 / 多行 / 数字 输入">
      <Section title="LineEdit">
        <ExampleCard title="A single-line plain text field" code={`<LineEdit defaultValue="西宫硝子" />`}>
          <LineEdit defaultValue="西宫硝子" />
        </ExampleCard>
        <ExampleCard title="A control for entering passwords" code={`<PasswordLineEdit placeholder="Enter password" />`}>
          <PasswordLineEdit placeholder="Enter password" />
        </ExampleCard>
      </Section>

      <Section title="TextEdit">
        <ExampleCard title="A rich text editing control" code={`<TextEdit defaultValue={'React-Fluent\\nA fluent design component library for the web.'} />`}>
          <TextEdit style={{ width: '100%', maxWidth: 400 }} defaultValue={'React-Fluent\nA fluent design component library for the web.'} />
        </ExampleCard>
      </Section>

      <Section title="SpinBox">
        <ExampleCard title="A text control used for numeric input" code={`<SpinBox defaultValue={3} />`}>
          <SpinBox defaultValue={3} />
        </ExampleCard>
      </Section>

      <Section title="HyperlinkLabel">
        <ExampleCard title="A hyperlink to an external URI" code={`<HyperlinkLabel url="https://qfluentwidgets.com">qfluentwidgets.com</HyperlinkLabel>`}>
          <HyperlinkLabel url="https://qfluentwidgets.com">qfluentwidgets.com</HyperlinkLabel>
        </ExampleCard>
      </Section>
    </GalleryPage>
  )
}
