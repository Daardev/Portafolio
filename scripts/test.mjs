import { access, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { renderHandlebarsString } from './handlebars/engine.mjs'
import { siteContent } from '../src/content/site-content.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

const indexTemplatePath = path.join(rootDir, 'index.html')
const partialsDir = path.join(rootDir, 'src', 'templates', 'partials')
const iconsSpritePath = path.join(rootDir, 'public', 'stack-icons.svg')
const publicDir = path.join(rootDir, 'public')

const getMatches = (content, regex) => [...content.matchAll(regex)].map((match) => match[1])

async function validateTemplateRender() {
  const indexTemplate = await readFile(indexTemplatePath, 'utf8')
  const html = await renderHandlebarsString({
    templateSource: indexTemplate,
    partialsDir,
    context: siteContent,
  })

  assert.match(html, /<section class="hero"/)
  assert.match(html, /<section class="stack"/)
  assert.match(html, /<section class="projects"/)
  assert.match(html, /<section class="contact"/)
  assert.match(html, /<footer class="footer"/)
  assert.match(html, /id="contact-form"/)
  assert.match(html, /Portfolio Darwin Muñoz/)
  assert.doesNotMatch(html, /{{[^}]+}}/)
}

async function validateAssetReferences() {
  const imageRefs = [
    siteContent.hero?.image?.src,
    ...(siteContent.projects?.items ?? []).map((item) => item.mediaImage),
  ].filter(Boolean)

  assert.ok(imageRefs.length > 0, 'No image references found in site content')

  await Promise.all(
    imageRefs.map(async (assetPath) => {
      const absolutePath = path.join(publicDir, assetPath.replace(/^\//, ''))
      await access(absolutePath)
    }),
  )
}

async function validateIconReferences() {
  const iconsSprite = await readFile(iconsSpritePath, 'utf8')
  const availableIcons = new Set(getMatches(iconsSprite, /<symbol id="([^"]+)"/g))

  const stackIcons = (siteContent.stack?.items ?? []).map((item) => item.iconId).filter(Boolean)
  const projectIcons = (siteContent.projects?.items ?? [])
    .flatMap((item) => item.icons ?? [])
    .filter(Boolean)
  const socialIcons = (siteContent.footer?.social?.links ?? [])
    .map((item) => item.iconId)
    .filter(Boolean)
  const usedIcons = [...new Set([...stackIcons, ...projectIcons, ...socialIcons])]

  assert.ok(usedIcons.length > 0, 'No icon references found in site content')
  usedIcons.forEach((iconId) => {
    assert.ok(availableIcons.has(iconId), `Missing icon id in sprite: ${iconId}`)
  })
}

try {
  await validateTemplateRender()
  console.log('[ok] Handlebars render integrity')

  await validateAssetReferences()
  console.log('[ok] Asset references integrity')

  await validateIconReferences()
  console.log('[ok] Icon references integrity')

  console.log('All validations passed')
} catch (error) {
  console.error('Validation failed')
  console.error(error)
  process.exitCode = 1
}
