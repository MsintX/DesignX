import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // base 设为相对路径：构建后用浏览器直接双击 dist/index.html（file://）也能加载 CSS/JS
  base: './',
  plugins: [react()],
})
