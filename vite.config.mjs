import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Handlebars from 'handlebars'
import { defineConfig } from 'vite'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const partialsDir = path.join(__dirname, 'src', 'templates', 'partials')
const partialsMarker = path.normalize(path.join('src', 'templates', 'partials'))

async function collectPartialFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true })
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dirPath, entry.name)
      if (entry.isDirectory()) return collectPartialFiles(fullPath)
      if (entry.isFile() && entry.name.endsWith('.hbs')) return [fullPath]
      return []
    }),
  )
  return files.flat()
}

async function renderIndexFromHandlebars(html) {
  const hbs = Handlebars.create()
  const partialFiles = await collectPartialFiles(partialsDir)

  await Promise.all(
    partialFiles.map(async (partialFilePath) => {
      const relativePath = path.relative(partialsDir, partialFilePath)
      const partialName = relativePath.replace(/\\/g, '/').replace(/\.hbs$/, '')
      const partialSource = await readFile(partialFilePath, 'utf8')
      hbs.registerPartial(partialName, partialSource)
    }),
  )

  const template = hbs.compile(html)
  return template({})
}

export default defineConfig({
  plugins: [
    {
      name: 'handlebars-index-renderer',
      transformIndexHtml: {
        order: 'pre',
        async handler(html) {
          return renderIndexFromHandlebars(html)
        },
      },
      configureServer(server) {
        server.watcher.add(path.join(partialsDir, '**/*.hbs'))

        const reloadOnPartialsChange = (filePath) => {
          const normalizedPath = path.normalize(filePath)
          if (!normalizedPath.endsWith('.hbs')) return
          if (!normalizedPath.includes(partialsMarker)) return
          server.ws.send({ type: 'full-reload' })
        }

        server.watcher.on('add', reloadOnPartialsChange)
        server.watcher.on('change', reloadOnPartialsChange)
        server.watcher.on('unlink', reloadOnPartialsChange)
      },
    },
  ],
})
