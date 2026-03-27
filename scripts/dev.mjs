import { watch } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import { renderIndex } from './render-index.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const templatesDir = path.join(rootDir, 'src', 'templates')

let renderTimer = null
let isRendering = false

const scheduleRender = () => {
  if (renderTimer) clearTimeout(renderTimer)
  renderTimer = setTimeout(async () => {
    if (isRendering) return
    try {
      isRendering = true
      await renderIndex()
      console.log('[hbs] index.html updated')
    } catch (error) {
      console.error('[hbs] Failed to render index.html')
      console.error(error)
    } finally {
      isRendering = false
    }
  }, 120)
}

await renderIndex()
console.log('[hbs] initial render complete')

const vite = spawn('vite', [], { cwd: rootDir, stdio: 'inherit', shell: true })

vite.on('exit', (code) => {
  process.exit(code ?? 0)
})

const watcher = watch(templatesDir, { recursive: true }, (_eventType, filename) => {
  if (!filename) return
  if (!filename.endsWith('.hbs')) return
  scheduleRender()
})

const shutdown = () => {
  watcher.close()
  if (!vite.killed) vite.kill()
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
