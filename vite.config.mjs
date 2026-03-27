import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'
import { renderHandlebarsString } from './scripts/handlebars/engine.mjs'
import { processContactRequest } from './api/contact.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const partialsDir = path.join(__dirname, 'src', 'templates', 'partials')
const partialsDirWithSep = `${partialsDir}${path.sep}`

const contentDir = path.join(__dirname, 'src', 'content')
const contentDirWithSep = `${contentDir}${path.sep}`
const contentFilePath = path.join(contentDir, 'site-content.mjs')

function isHandlebarsPartial(filePath) {
  const resolved = path.resolve(filePath)
  if (!resolved.endsWith('.hbs')) return false
  return resolved === partialsDir || resolved.startsWith(partialsDirWithSep)
}

function isContentFile(filePath) {
  const resolved = path.resolve(filePath)
  const isContentSource = resolved.endsWith('.js') || resolved.endsWith('.mjs') || resolved.endsWith('.json')
  if (!isContentSource) return false
  return resolved === contentDir || resolved.startsWith(contentDirWithSep)
}

async function loadTemplateContext() {
  const contentModuleUrl = pathToFileURL(contentFilePath).href
  const { siteContent } = await import(`${contentModuleUrl}?t=${Date.now()}`)
  return siteContent
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
    })
    req.on('end', () => resolve(body))
    req.on('error', reject)
  })
}

export default defineConfig({
  plugins: [
    {
      name: 'handlebars-index-renderer',
      transformIndexHtml: {
        order: 'pre',
        async handler(html) {
          const context = await loadTemplateContext()
          return renderHandlebarsString({
            templateSource: html,
            partialsDir,
            context,
          })
        },
      },
      configureServer(server) {
        server.middlewares.use('/api/contact', async (req, res, next) => {
          if (req.method !== 'POST') return next()

          try {
            const rawBody = await readRawBody(req)
            const payload = rawBody ? JSON.parse(rawBody) : {}
            const result = await processContactRequest(payload, process.env)

            res.statusCode = result.status
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(result.data))
          } catch (error) {
            console.error('Vite contact middleware error:', error)
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                ok: false,
                message: 'No se pudo procesar la solicitud de contacto.',
              }),
            )
          }
        })

        server.watcher.add(path.join(partialsDir, '**/*.hbs'))
        server.watcher.add(path.join(contentDir, '**/*.js'))
        server.watcher.add(path.join(contentDir, '**/*.mjs'))
        server.watcher.add(path.join(contentDir, '**/*.json'))

        const reloadOnSourceChange = (filePath) => {
          if (!isHandlebarsPartial(filePath) && !isContentFile(filePath)) return
          server.ws.send({ type: 'full-reload' })
        }

        server.watcher.on('add', reloadOnSourceChange)
        server.watcher.on('change', reloadOnSourceChange)
        server.watcher.on('unlink', reloadOnSourceChange)
      },
    },
  ],
})
