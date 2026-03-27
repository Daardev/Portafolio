import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import Handlebars from 'handlebars'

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

async function registerPartials(hbs, partialsDir) {
  const partialFiles = await collectPartialFiles(partialsDir)

  await Promise.all(
    partialFiles.map(async (partialFilePath) => {
      const relativePath = path.relative(partialsDir, partialFilePath)
      const partialName = relativePath.replace(/\\/g, '/').replace(/\.hbs$/, '')
      const partialSource = await readFile(partialFilePath, 'utf8')
      hbs.registerPartial(partialName, partialSource)
    }),
  )
}

export async function createTemplateEngine(partialsDir) {
  const hbs = Handlebars.create()
  await registerPartials(hbs, partialsDir)
  return hbs
}

export async function renderHandlebarsString({ templateSource, partialsDir, context = {} }) {
  const hbs = await createTemplateEngine(partialsDir)
  const template = hbs.compile(templateSource)
  return template(context)
}
