import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { product } from './product.mjs'
import { checkoutUrl } from '../public/tracking.js'

const checkout = product.checkout

test('encaminha UTMs inclusive espaços e valores repetidos', () => {
  const target = new URL(checkoutUrl(checkout, '?utm_source=meta&utm_content=Tric%C3%B4+3D&utm_content=b'))
  assert.equal(target.origin + target.pathname, checkout)
  assert.equal(target.searchParams.get('utm_source'), 'meta')
  assert.deepEqual(target.searchParams.getAll('utm_content'), ['Tricô 3D', 'b'])
})

test('mantém os parâmetros próprios do checkout e filtra os demais', () => {
  assert.equal(checkoutUrl(checkout + '?coupon=1', '?email=privado&next=https://example.com'), checkout + '?coupon=1')
  assert.equal(checkoutUrl(checkout, ''), checkout)
  assert.equal(checkoutUrl(checkout + '?src=oferta', '?src=campanha&utm_medium=cpc'), checkout + '?src=oferta&utm_medium=cpc')
})

test('a UTMify tem dois scripts inertes no head, na ordem fornecida', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const head = html.split('</head>')[0]
  const template = head.match(/<template id="utmify-scripts">([\s\S]*?)<\/template>/)
  assert.ok(template)
  const sources = [...template[1].matchAll(/atob\("([^"]+)"\)/g)].map(([, payload]) => {
    const bytes = Buffer.from(payload, 'base64')
    const length = bytes[0]
    const data = bytes.subarray(length + 1).map((byte, index) => byte ^ bytes[1 + index % length])
    return JSON.parse(data.toString('utf8')).url
  })
  assert.deepEqual(sources, [
    'https://cdn.utmify.com.br/scripts/utms/latest.js',
    'https://cdn.utmify.com.br/scripts/pixel/pixel.js',
  ])
})

test('os cinco CTAs apontam para o mesmo checkout e as imagens existem em WebP', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const ctas = [...html.matchAll(/data-buy="[^"]+" href="([^"]+)"/g)]
  assert.equal(ctas.length, 5)
  for (const [, href] of ctas) assert.equal(href, checkout)
  for (const [, src] of html.matchAll(/<img src="(\.?\/images\/[^"]+)"/g)) {
    const asset = await readFile(new URL('../dist/' + src.replace(/^\//, ''), import.meta.url))
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP')
  }
})

test('repassa fbclid e os parâmetros principais de campanha', () => {
  const campaign = '?src=anuncio&fbclid=ABC&utm_source=ig&utm_medium=cpc&utm_campaign=natal&utm_content=video&utm_term=stl'
  assert.equal(new URL(checkoutUrl(checkout, campaign)).search, campaign)
})

test('SEO inicial inclui URL canônica, oferta em BRL e FAQ completo', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
  assert.equal(json['@type'], 'Product')
  assert.equal(product.url, 'https://stlbox.shop/')
  assert.equal(json.url, product.url)
  assert.equal(json.brand.name, 'STL BOX')
  assert.equal(json.offers.price, '29.90')
  assert.equal(json.offers.priceCurrency, 'BRL')
  assert.equal(json.offers.url, checkout)
  assert.equal((html.match(/<h1>/g) ?? []).length, 1)
  assert.equal((html.match(/<details name="faq-colecao">/g) ?? []).length, 5)
  assert.ok(html.includes(`rel="canonical" href="${product.url}"`))
  assert.ok(html.includes('<title>Arquivos STL de Natal Tricotado | STL BOX</title>'))
  assert.ok(html.includes(`property="og:image" content="${new URL(product.socialImage, product.url).href}"`))
  assert.ok(html.includes(`property="og:url" content="${product.url}"`))
  assert.ok(html.includes(`name="twitter:image" content="${new URL(product.socialImage, product.url).href}"`))
  assert.equal(json.image[0], new URL(product.coverImage, product.url).href)
  const robots = await readFile(new URL('../dist/robots.txt', import.meta.url), 'utf8')
  const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8')
  assert.ok(sitemap.includes(`<loc>${product.url}</loc>`))
  if (['preview', 'development'].includes(process.env.VERCEL_ENV)) {
    assert.ok(html.includes('name="robots" content="noindex, nofollow"'))
    assert.ok(!robots.includes('Sitemap:'))
  } else {
    assert.ok(html.includes('name="robots" content="index, follow'))
    assert.ok(robots.includes(`Sitemap: ${product.url}sitemap.xml`))
  }
})
