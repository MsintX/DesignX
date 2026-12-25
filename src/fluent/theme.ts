/** 主题与主题色工具
 *  衍生色算法对齐 qfluentwidgets/stylesheet.py ThemeColor.color() 的 HSV 派生：
 *   light1=v*1.05；light2=s*0.75 v*1.05；light3=s*0.65 v*1.05
 *   dark1=v*0.75；dark2=s*1.05 v*0.5；dark3=s*1.1 v*0.4
 */

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function rgbToHex(r: number, g: number, b: number): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')
  return `#${c(r)}${c(g)}${c(b)}`
}

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h /= 6
    if (h < 0) h += 1
  }
  const s = max === 0 ? 0 : d / max
  return [h, s, max]
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const i = Math.floor(h * 6)
  const f = h * 6 - i
  const p = v * (1 - s)
  const q = v * (1 - f * s)
  const t = v * (1 - (1 - f) * s)
  let r = 0, g = 0, b = 0
  switch (i % 6) {
    case 0: r = v; g = t; b = p; break
    case 1: r = q; g = v; b = p; break
    case 2: r = p; g = v; b = t; break
    case 3: r = p; g = q; b = v; break
    case 4: r = t; g = p; b = v; break
    case 5: r = v; g = p; b = q; break
  }
  return [r * 255, g * 255, b * 255]
}

const clamp01 = (x: number) => Math.max(0, Math.min(1, x))

export function deriveThemeColors(hex: string) {
  const [r, g, b] = hexToRgb(hex)
  const [h, s, v] = rgbToHsv(r, g, b)
  const mk = (ns: number, nv: number) => {
    const [rr, gg, bb] = hsvToRgb(h, clamp01(ns), clamp01(nv))
    return rgbToHex(rr, gg, bb)
  }
  return {
    primary: hex,
    light1: mk(s, v * 1.05),
    light2: mk(s * 0.75, v * 1.05),
    light3: mk(s * 0.65, v * 1.05),
    dark1: mk(s, v * 0.75),
    dark2: mk(s * 1.05, v * 0.5),
    dark3: mk(s * 1.1, v * 0.4),
  }
}

/** 把主题色写入 :root 的 CSS 变量（同时驱动暗/亮两套引用主题色的地方） */
export function applyThemeColor(hex: string) {
  const c = deriveThemeColors(hex)
  const root = document.documentElement
  root.style.setProperty('--theme-primary', c.primary)
  root.style.setProperty('--theme-light-1', c.light1)
  root.style.setProperty('--theme-light-2', c.light2)
  root.style.setProperty('--theme-light-3', c.light3)
  root.style.setProperty('--theme-dark-1', c.dark1)
  root.style.setProperty('--theme-dark-2', c.dark2)
  root.style.setProperty('--theme-dark-3', c.dark3)
}

export function setThemeMode(theme: 'light' | 'dark') {
  document.documentElement.dataset.theme = theme
}
