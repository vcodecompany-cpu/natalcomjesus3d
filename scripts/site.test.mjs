import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { checkoutUrl, setupPixel } from '../public/tracking.js'

const checkout = 'https://pay.cakto.com.br/fvoyb27_1383769'

test('encaminha UTMs inclusive espaços e valores repetidos', () => {
  const target = new URL(checkoutUrl(checkout, '?utm_source=meta&utm_content=Tric%C3%B4+3D&utm_content=b'))
  assert.equal(target.origin + target.pathname, checkout)
  assert.equal(target.searchParams.get('utm_source'), 'meta')
  assert.deepEqual(target.searchParams.getAll('utm_content'), ['Tricô 3D', 'b'])
})

test('mantém os parâmetros próprios do checkout e filtra os demais', () => {
  assert.equal(checkoutUrl(checkout + '?coupon=1', '?email=privado&next=https://example.com'), checkout + '?coupon=1')
  assert.equal(checkoutUrl(checkout, ''), checkout)
})

test('Pixel fica inativo com ID vazio ou inválido', () => {
  setupPixel('')('PageView')
  setupPixel('exemplo')('PageView')
})

test('os cinco CTAs apontam para o mesmo checkout e as imagens existem em WebP', async () => {
  const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8')
  const ctas = [...html.matchAll(/data-buy href="([^"]+)"/g)]
  assert.equal(ctas.length, 5)
  for (const [, href] of ctas) assert.equal(href, checkout)
  for (const [, src] of html.matchAll(/<img src="(\.\/images\/[^"]+)"/g)) {
    const asset = await readFile(new URL('../public/' + src, import.meta.url))
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP')
  }
})
