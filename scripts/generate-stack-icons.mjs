import { writeFile } from 'node:fs/promises'
import {
  siAstro,
  siCloudflare,
  siCloudinary,
  siFigma,
  siFirebase,
  siGit,
  siGithub,
  siInstagram,
  siJavascript,
  siMercadopago,
  siNodedotjs,
  siSupabase,
  siTailwindcss,
  siVercel,
  siVite,
  siWordpress,
} from 'simple-icons'

const simpleIconSymbols = [
  ['tailwind-icon', siTailwindcss],
  ['vite-icon', siVite],
  ['nodejs-icon', siNodedotjs],
  ['firebase-icon', siFirebase],
  ['supabase-icon', siSupabase],
  ['mercadopago-icon', siMercadopago],
  ['javascript-icon', siJavascript],
  ['astro-icon', siAstro],
  ['vercel-icon', siVercel],
  ['cloudflare-icon', siCloudflare],
  ['wordpress-icon', siWordpress],
  ['git-icon', siGit],
  ['github-icon', siGithub],
  ['instagram-icon', siInstagram],
  ['cloudinary-icon', siCloudinary],
  ['figma-icon', siFigma],
]

const customSymbols = [
  {
    id: 'stitch-icon',
    viewBox: '0 0 24 24',
    markup: `
    <rect x="2" y="2" width="20" height="20" rx="4.5" fill="currentColor" />
    <path
      fill="#0D0D0D"
      d="M9 6h6v2H13v8h2v2H9v-2h2V8H9z"
    />
`,
  },
  {
    id: 'transbank-icon',
    viewBox: '0 0 24 24',
    markup: `<path fill="currentColor" d="M3 5h18v2.7H3zm0 5.2h13.5v2.7H3zm0 5.2h9.5v2.7H3z"/>`,
  },
  {
    id: 'linkedin-icon',
    viewBox: '0 0 24 24',
    markup: `
    <path fill="currentColor" d="M5.2 8.1A2.1 2.1 0 1 0 5.2 4a2.1 2.1 0 0 0 0 4.1zM3.8 9.6h2.8V20H3.8zM8.6 9.6h2.7V11c.6-.9 1.8-1.6 3.4-1.6 3 0 4.9 2.1 4.9 5.8V20h-2.9v-4.2c0-1.8-.7-3-2.3-3-1.2 0-2 .8-2.3 1.7-.1.3-.1.7-.1 1V20H8.6z"/>
`,
  },
]

const symbolBlocks = [
  ...simpleIconSymbols.map(([id, icon]) => {
    return [
      `  <symbol id="${id}" viewBox="0 0 24 24">`,
      `    <path fill="currentColor" d="${icon.path}"/>`,
      '  </symbol>',
    ].join('\n')
  }),
  ...customSymbols.map((customSymbol) => {
    return [
      `  <symbol id="${customSymbol.id}" viewBox="${customSymbol.viewBox}">`,
      customSymbol.markup.trimEnd(),
      '  </symbol>',
    ].join('\n')
  }),
]

const output = ['<svg xmlns="http://www.w3.org/2000/svg">', ...symbolBlocks, '</svg>', ''].join('\n')

await writeFile('public/stack-icons.svg', output, 'utf8')
console.log('[icons] public/stack-icons.svg generated')
