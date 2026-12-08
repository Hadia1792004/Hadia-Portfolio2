// Fills dist/index.html with the rendered home page, so search engines and link
// previews see the content without running JavaScript. React then hydrates it.
import { readFile, rm, writeFile } from 'node:fs/promises'

const serverDir = new URL('../dist-ssr/', import.meta.url)
const indexFile = new URL('../dist/index.html', import.meta.url)
const placeholder = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', serverDir))
const template = await readFile(indexFile, 'utf8')

if (!template.includes(placeholder)) {
  throw new Error(`Could not find ${placeholder} in dist/index.html`)
}

await writeFile(
  indexFile,
  template.replace(placeholder, `<div id="root">${render('/')}</div>`),
)
await rm(serverDir, { recursive: true, force: true })

console.log('Prerendered / into dist/index.html')
