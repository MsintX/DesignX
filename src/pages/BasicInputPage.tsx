import { useState } from 'react'
import { GalleryPage, Section, ExampleCard } from './GalleryPage'
import {
  PushButton, PrimaryPushButton, ToolButton, PrimaryToolButton,
  TransparentPushButton, TransparentToolButton, HyperlinkButton,
  ToggleButton, ToggleToolButton, PillPushButton, PillToolButton,
  DropDownPushButton, DropDownToolButton, SplitButton, SplitToolButton,
} from '../fluent/Button'
import { CheckBox } from '../fluent/CheckBox'
import { ComboBox, EditableComboBox } from '../fluent/ComboBox'
import { RadioButton } from '../fluent/RadioButton'
import { Slider } from '../fluent/Slider'
import { SwitchButton } from '../fluent/SwitchButton'
import { DatePicker } from '../fluent/DatePicker'
import { SendIcon, SearchIcon } from '../fluent/icons'

export default function BasicInputPage() {
  const [radio, setRadio] = useState(0)
  return (
    <GalleryPage title="Basic input" caption="react-fluent — 按钮 / 复选框 / 下拉框 / 滑块 / 开关">
      <Section title="PushButton">
        <ExampleCard title="A simple button with text content" code={`<PushButton>Standard push button</PushButton>`}>
          <PushButton>Standard push button</PushButton>
        </ExampleCard>
        <ExampleCard title="Accent style applied to push button" code={`<PrimaryPushButton>Accent style button</PrimaryPushButton>`}>
          <PrimaryPushButton>Accent style button</PrimaryPushButton>
        </ExampleCard>
        <ExampleCard title="A transparent push button" code={`<TransparentPushButton icon={<SearchIcon />}>Transparent</TransparentPushButton>`}>
          <TransparentPushButton icon={<SearchIcon />}>Transparent</TransparentPushButton>
        </ExampleCard>
        <ExampleCard title="A hyperlink button that navigates to a URI" code={`<HyperlinkButton>GitHub</HyperlinkButton>`}>
          <HyperlinkButton>GitHub</HyperlinkButton>
        </ExampleCard>
      </Section>

      <Section title="ToolButton">
        <ExampleCard title="A button with graphical content" code={`<ToolButton icon={<SearchIcon />} />`}>
          <ToolButton icon={<SearchIcon />} />
        </ExampleCard>
        <ExampleCard title="Accent style applied to tool button" code={`<PrimaryToolButton icon={<SendIcon />} />`}>
          <PrimaryToolButton icon={<SendIcon />} />
        </ExampleCard>
        <ExampleCard title="A transparent tool button" code={`<TransparentToolButton icon={<SearchIcon />} />`}>
          <TransparentToolButton icon={<SearchIcon />} />
        </ExampleCard>
        <ExampleCard title="A toggle tool button" code={`<ToggleToolButton icon={<SendIcon />} />`}>
          <ToggleToolButton icon={<SendIcon />} />
        </ExampleCard>
      </Section>

      <Section title="Toggle / Pill">
        <ExampleCard title="A simple toggle push button" code={`<ToggleButton>Start practicing</ToggleButton>`}>
          <ToggleButton>Start practicing</ToggleButton>
        </ExampleCard>
        <ExampleCard title="Pill push button" code={`<PillPushButton>Tag</PillPushButton>`}>
          <PillPushButton>Tag</PillPushButton>
        </ExampleCard>
        <ExampleCard title="Pill tool button" code={`<PillToolButton icon={<SearchIcon />} />`}>
          <PillToolButton icon={<SearchIcon />} />
        </ExampleCard>
      </Section>

      <Section title="Drop down / Split">
        <ExampleCard title="A push button with drop down menu" code={`<DropDownPushButton icon={<SendIcon />}>Email</DropDownPushButton>`}>
          <DropDownPushButton icon={<SendIcon />}>Email</DropDownPushButton>
        </ExampleCard>
        <ExampleCard title="A tool button with drop down menu" code={`<DropDownToolButton icon={<SendIcon />} />`}>
          <DropDownToolButton icon={<SendIcon />} />
        </ExampleCard>
        <ExampleCard title="A split push button with drop down menu" code={`<SplitButton items={['Star Platinum', 'Crazy Diamond']}>Choose your stand</SplitButton>`}>
          <SplitButton items={['Star Platinum', 'Crazy Diamond']}>Choose your stand</SplitButton>
        </ExampleCard>
        <ExampleCard title="A split tool button with drop down menu" code={`<SplitToolButton icon={<SearchIcon />} items={['Sing', 'Jump', 'Rap']} />`}>
          <SplitToolButton icon={<SearchIcon />} items={['Sing', 'Jump', 'Rap']} />
        </ExampleCard>
      </Section>

      <Section title="CheckBox">
        <ExampleCard title="A 2-state CheckBox" code={`<CheckBox text="Two-state CheckBox" />`}>
          <CheckBox text="Two-state CheckBox" />
        </ExampleCard>
        <ExampleCard title="A 3-state CheckBox" code={`<CheckBox text="Three-state CheckBox" tristate />`}>
          <CheckBox text="Three-state CheckBox" tristate />
        </ExampleCard>
      </Section>

      <Section title="ComboBox">
        <ExampleCard title="A ComboBox with items" code={`<ComboBox items={['shoko 🥰', '西宫硝子 😊', '硝子酱 😘']} />`}>
          <ComboBox items={['shoko 🥰', '西宫硝子 😊', '硝子酱 😘']} />
        </ExampleCard>
        <ExampleCard title="An editable ComboBox" code={`<EditableComboBox items={['Star Platinum', 'Crazy Diamond', 'Gold Experience']} placeholder="Choose your stand" />`}>
          <EditableComboBox items={['Star Platinum', 'Crazy Diamond', 'Gold Experience']} placeholder="Choose your stand" />
        </ExampleCard>
      </Section>

      <Section title="RadioButton">
        <ExampleCard title="A group of RadioButton controls" code={`<RadioButton text="Star Platinum" checked={radio === 0} onChange={() => setRadio(0)} />\n<RadioButton text="Crazy Diamond" checked={radio === 1} onChange={() => setRadio(1)} />\n<RadioButton text="Soft and Wet" checked={radio === 2} onChange={() => setRadio(2)} />`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <RadioButton text="Star Platinum" checked={radio === 0} onChange={() => setRadio(0)} />
            <RadioButton text="Crazy Diamond" checked={radio === 1} onChange={() => setRadio(1)} />
            <RadioButton text="Soft and Wet" checked={radio === 2} onChange={() => setRadio(2)} />
          </div>
        </ExampleCard>
      </Section>

      <Section title="Slider">
        <ExampleCard title="A simple horizontal slider" code={`<Slider defaultValue={30} />`}>
          <Slider defaultValue={30} />
        </ExampleCard>
      </Section>

      <Section title="SwitchButton">
        <ExampleCard title="A simple switch button" code={`<SwitchButton defaultChecked />`}>
          <SwitchButton defaultChecked />
        </ExampleCard>
      </Section>

      <Section title="DatePicker">
        <ExampleCard title="A calendar based date picker" code={`<DatePicker defaultValue={new Date(2026, 6, 30)} onChange={d => console.log(d)} />`}>
          <DatePicker defaultValue={new Date(2026, 6, 30)} />
        </ExampleCard>
      </Section>
    </GalleryPage>
  )
}
