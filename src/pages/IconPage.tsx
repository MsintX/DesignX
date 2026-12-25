/**
 * 对应 examples/gallery/app/view/icon_interface.py 的 IconInterface。
 *  - 标题 "Fluent Icons Library" + 搜索框（SearchLineEdit）
 *  - 流式网格 IconCard（96×96，图标 28 + 名称），点击选中
 *  - 右侧 IconInfoPanel（216px）：大图标 + 名称 + FluentIcon.<Name>
 *  - 搜索按名称前缀/包含过滤（Trie 简化为中心包含匹配）
 */
import { useMemo, useState } from 'react'
import { FLUENT_ICON_NAMES } from '../fluent/fluentIcons'
import { SearchIcon } from '../fluent/icons'

interface IconPageProps {
  theme: 'light' | 'dark'
}

export default function IconPage({ theme }: IconPageProps) {
  const [keyword, setKeyword] = useState('')
  const [selected, setSelected] = useState(FLUENT_ICON_NAMES[0])

  const suffix = theme === 'dark' ? 'white' : 'black'
  // 用相对路径（不带前导 /），兼容 GitHub Pages 子路径与本地 file:// 直接打开
  const iconUrl = (name: string) => `https://raw.githubusercontent.com/zhouchentao666/react-fluent/main/public/icons/${name}_${suffix}.svg`

  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase()
    if (!k) return FLUENT_ICON_NAMES
    return FLUENT_ICON_NAMES.filter(n => n.toLowerCase().includes(k))
  }, [keyword])

  return (
    <div className="g-page">
      <div className="g-page__title">Fluent Icons Library</div>
      <div className="g-page__caption">DesignX — 图标</div>

      <div className="iconview">
        {/* 搜索框 + 网格 */}
        <div className="iconview__main f-scroll">
          <div className="iconview__search">
            <span className="iconview__search-icon"><SearchIcon size={14} /></span>
            <input
              className="f-lineedit iconview__input"
              placeholder="Search icons"
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
            />
          </div>
          <div className="iconview__grid">
            {filtered.map(name => (
              <button
                key={name}
                className="iconcard"
                data-selected={name === selected}
                onClick={() => setSelected(name)}
                title={name}
              >
                <img className="iconcard__icon" src={iconUrl(name)} alt={name} draggable={false} />
                <span className="iconcard__name">{name}</span>
              </button>
            ))}
            {filtered.length === 0 && (
              <div style={{ color: 'rgba(0,0,0,0.4)', padding: 12 }}>No icons found</div>
            )}
          </div>
        </div>

        {/* 信息面板 */}
        <div className="iconinfo">
          <div className="iconinfo__name">{selected}</div>
          <img className="iconinfo__big" src={iconUrl(selected)} alt={selected} draggable={false} />
          <div className="iconinfo__title">Icon name</div>
          <div className="iconinfo__val">{selected}</div>
          <div className="iconinfo__title">Enum member</div>
          <div className="iconinfo__val">FluentIcon.{selected}</div>
        </div>
      </div>
    </div>
  )
}
