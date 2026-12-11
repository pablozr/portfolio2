// Grava o HTML pronto dentro do dist: no 4G o título aparece antes do JavaScript chegar.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'

const { html } = await import('./.ssr/servidor.js')
const fontes = readdirSync('dist/assets').filter(f => /^(passion-one-latin-700|fraunces-latin-900).*\.woff2$/.test(f))
const preload = fontes.map(f => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join('')
const pagina = readFileSync('dist/index.html', 'utf8')
if (!pagina.includes('<!--app-->')) throw new Error('marcador <!--app--> não encontrado')
writeFileSync('dist/index.html', pagina.replace('<!--app-->', () => html).replace('</title>', () => '</title>' + preload))
rmSync('.ssr', { recursive: true })
