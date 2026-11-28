import product from './product-config.js'
import { checkoutUrl, setupPixel } from './tracking.js'

const pixelId = document.querySelector('meta[name="meta-pixel-id"]').content
let track = () => {}
let trackingEnabled = false

// Dispatch this event only after the consent manager authorizes marketing.
window.addEventListener('stl:marketing-consent', () => {
  if (trackingEnabled || !/^\d+$/.test(pixelId)) return
  trackingEnabled = true
  track = setupPixel(pixelId)
  track('ViewContent', product)
})

for (const link of document.querySelectorAll('[data-buy]')) {
  link.href = checkoutUrl(link.href, location.search)
  link.addEventListener('click', (event) => {
    if (!event.defaultPrevented) track('InitiateCheckout', { ...product, cta_section: link.dataset.buy })
  })
}

const sticky = document.querySelector('.mobile-buy')
const heroBuy = document.querySelector('[data-buy="hero"]')
const bottom = document.querySelector('footer')
const inlineBuy = [...document.querySelectorAll('[data-buy="oferta"], [data-buy="final"]')]
let scrollFrame
function updateSticky() {
  scrollFrame = undefined
  const visibleBuy = inlineBuy.some((link) => {
    const bounds = link.getBoundingClientRect()
    return bounds.bottom > 0 && bounds.top < window.innerHeight
  })
  sticky.hidden = heroBuy.getBoundingClientRect().bottom > 0 || visibleBuy ||
    bottom.getBoundingClientRect().top < window.innerHeight
}
function scheduleSticky() {
  scrollFrame ??= requestAnimationFrame(updateSticky)
}
window.addEventListener('scroll', scheduleSticky, { passive: true })
window.addEventListener('resize', scheduleSticky)
window.addEventListener('pageshow', scheduleSticky)
updateSticky()

const gallery = [...document.querySelectorAll('[data-gallery]')]
const filters = document.querySelector('.filters')
filters.hidden = false
filters.addEventListener('click', ({ target }) => {
  const button = target.closest('button[data-filter]')
  if (!button) return
  const category = button.dataset.filter
  for (const filter of filters.querySelectorAll('button')) {
    filter.setAttribute('aria-pressed', String(filter === button))
  }
  for (const link of gallery) link.hidden = category !== 'todos' && category !== link.dataset.gallery
})

const dialog = document.querySelector('#lightbox')
const title = dialog.querySelector('#lightbox-title')
const image = dialog.querySelector('#lightbox-image')
const controls = dialog.querySelector('.dialog-controls')
let slides = []
let current = 0
let opener
let touchStart

function showImage(index) {
  current = (index + slides.length) % slides.length
  const link = slides[current]
  title.textContent = link.dataset.caption || link.textContent.trim()
  image.src = link.href
  image.alt = 'Ilustração de ' + title.textContent
}

if (typeof dialog.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-gallery], [data-zoom]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      opener = link
      slides = link.hasAttribute('data-gallery') ? gallery.filter((item) => !item.hidden) : [link]
      controls.hidden = slides.length < 2
      showImage(slides.indexOf(link))
      dialog.showModal()
    })
  }
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close())
  dialog.querySelector('[data-prev]').addEventListener('click', () => showImage(current - 1))
  dialog.querySelector('[data-next]').addEventListener('click', () => showImage(current + 1))
  dialog.addEventListener('close', () => opener?.focus())
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return
    const bounds = dialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close()
  })
  dialog.addEventListener('keydown', (event) => {
    if (slides.length < 2) return
    if (event.key === 'ArrowLeft') showImage(current - 1)
    if (event.key === 'ArrowRight') showImage(current + 1)
  })
  image.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : undefined
  }, { passive: true })
  image.addEventListener('touchend', (event) => {
    if (!touchStart || slides.length < 2) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.clientX
    const dy = touch.clientY - touchStart.clientY
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showImage(current + (dx < 0 ? 1 : -1))
    touchStart = undefined
  }, { passive: true })
}
