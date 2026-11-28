import { cp, readFile, rm, writeFile } from 'node:fs/promises'
import { product } from './product.mjs'
import { renderTechnicalShowcase } from './technical.mjs'

const dist = new URL('../dist/', import.meta.url)
const preview = ['preview', 'development'].includes(process.env.VERCEL_ENV)
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.description,
  brand: { '@type': 'Brand', name: product.brand },
  image: [new URL(product.coverImage, product.url).href],
  url: product.url,
  offers: {
    '@type': 'Offer', url: product.checkout, price: product.price,
    priceCurrency: product.currency, availability: 'https://schema.org/InStock',
  },
}

const values = {
  ...product,
  copyrightYear: new Intl.DateTimeFormat('pt-BR', { year: 'numeric', timeZone: 'America/Sao_Paulo' }).format(new Date()),
  schema: JSON.stringify(schema).replaceAll('<', '\\u003c'),
  robots: preview ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
  technical: renderTechnicalShowcase(),
}
const template = await readFile(new URL('../src/index.html', import.meta.url), 'utf8')
const html = template.replace(/{{(\w+)}}/g, (_, key) => {
  if (!Object.hasOwn(values, key)) throw new Error('Token inválido: ' + key)
  return values[key]
})

await rm(dist, { recursive: true, force: true })
await cp(new URL('../public/', import.meta.url), dist, { recursive: true })
await Promise.all([
  writeFile(new URL('index.html', dist), html),
  writeFile(new URL('product-config.js', dist), 'export default ' + JSON.stringify({
    value: Number(product.price), currency: product.currency, content_name: product.name,
  }) + '\n'),
  writeFile(new URL('robots.txt', dist), 'User-agent: *\nAllow: /\n' +
    (preview ? '' : 'Sitemap: ' + product.url + 'sitemap.xml\n')),
  writeFile(new URL('sitemap.xml', dist), '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
    product.url + '</loc></url></urlset>\n'),
])
