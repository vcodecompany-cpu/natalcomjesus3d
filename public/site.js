import { checkoutUrl, setupPixel } from './tracking.js'

const track = setupPixel(document.querySelector('meta[name="meta-pixel-id"]').content)
for (const link of document.querySelectorAll('[data-buy]')) {
  link.href = checkoutUrl(link.href, location.search)
  link.addEventListener('click', () => track('InitiateCheckout', { value: 29.90, currency: 'BRL' }))
}

const gallery = [...document.querySelectorAll('[data-gallery]')]
const dialog = document.querySelector('#lightbox')
const title = dialog.querySelector('#lightbox-title')
const image = dialog.querySelector('#lightbox-image')
let current = 0

function showImage(index) {
  current = (index + gallery.length) % gallery.length
  const link = gallery[current]
  title.textContent = link.textContent.trim()
  image.src = link.href
  image.alt = 'Ilustração de ' + title.textContent
}

if (typeof dialog.showModal === 'function') {
  gallery.forEach((link, index) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      showImage(index)
      dialog.showModal()
    })
  })
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close())
  dialog.querySelector('[data-prev]').addEventListener('click', () => showImage(current - 1))
  dialog.querySelector('[data-next]').addEventListener('click', () => showImage(current + 1))
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showImage(current - 1)
    if (event.key === 'ArrowRight') showImage(current + 1)
  })
}
