import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Short content hash of each CV, appended to its link as `?v=<hash>`.
// The URL changes whenever a PDF changes, so phones and browsers can't
// keep showing a cached or previously downloaded old version.
// (In `npm run dev`, restart the server after replacing a PDF.)
function fileVersion(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 10)
}

const cvVersion = {
  en: fileVersion('public/res/ChengharvPen_CV_EN.pdf'),
  fr: fileVersion('public/res/ChengharvPen_CV_FR.pdf'),
}

export default defineConfig({
  // Relative asset paths, so the build works at the domain root or under a sub-path.
  base: './',
  plugins: [react()],
  define: {
    __CV_VERSION__: JSON.stringify(cvVersion),
  },
})
