import { readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Handlebars from 'handlebars'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

const templatePath = path.join(rootDir, 'src', 'templates', 'index.hbs')
const partialsDir = path.join(rootDir, 'src', 'templates', 'partials')
const outputPath = path.join(rootDir, 'index.html')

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

export async function renderIndex() {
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

  const templateSource = await readFile(templatePath, 'utf8')

  const template = hbs.compile(templateSource)
  const html = template({})

  await writeFile(outputPath, html, 'utf8')
}

const runAsScript = process.argv[1] && path.resolve(process.argv[1]) === __filename

if (runAsScript) {
  renderIndex().catch((error) => {
    console.error('Failed to render index.html from Handlebars template.')
    console.error(error)
    process.exitCode = 1
  })
}
