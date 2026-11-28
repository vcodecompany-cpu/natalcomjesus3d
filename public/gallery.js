const gallery = [...document.querySelectorAll('[data-gallery]')]
const grid = document.querySelector('#modelos')
const indicators = document.querySelector('.gallery-indicators')
const dots = [...indicators.querySelectorAll('button')]
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

function slideOffsets() {
  const scroll = grid.scrollLeft
  const padding = parseFloat(getComputedStyle(grid).paddingLeft)
  const start = grid.getBoundingClientRect().left + padding
  const max = grid.scrollWidth - grid.clientWidth
  return gallery.map((card) => Math.max(0, Math.min(card.getBoundingClientRect().left - start + scroll, max)))
}

let frame
let activeIndex = 0
function syncIndicators() {
  frame = undefined
  const scroll = grid.scrollLeft
  const distances = slideOffsets().map((offset) => Math.abs(scroll - offset))
  const nextIndex = distances.indexOf(Math.min(...distances))
  if (nextIndex === activeIndex) return
  dots[activeIndex].removeAttribute('aria-current')
  dots[nextIndex].setAttribute('aria-current', 'true')
  activeIndex = nextIndex
}

indicators.hidden = false
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    grid.scrollTo({ left: slideOffsets()[index], behavior: reducedMotion.matches ? 'auto' : 'smooth' })
  })
})
grid.addEventListener('scroll', () => {
  frame ??= requestAnimationFrame(syncIndicators)
}, { passive: true })
window.addEventListener('resize', syncIndicators)
syncIndicators()

const dialog = document.querySelector('#lightbox')
const title = dialog.querySelector('#lightbox-title')
const image = dialog.querySelector('#lightbox-image')
const imagePanel = image.parentElement
const navigation = dialog.querySelector('.dialog-nav')
const position = dialog.querySelector('[data-position]')
const zoom = dialog.querySelector('[data-image-zoom]')
let slides = []
let current = 0
let opener
let touchStart

function setZoom(enabled) {
  zoom.setAttribute('aria-pressed', String(enabled))
  zoom.textContent = enabled ? 'Reduzir' : 'Ampliar'
  imagePanel.classList.toggle('zoomed', enabled)
  imagePanel.tabIndex = enabled ? 0 : -1
  imagePanel.scrollTo(0, 0)
}

function showImage(index) {
  current = (index + slides.length) % slides.length
  const link = slides[current]
  const thumbnail = link.querySelector('img')
  title.textContent = link.dataset.caption || link.querySelector('span').textContent.trim()
  image.src = link.href
  image.alt = thumbnail.alt
  position.textContent = `${current + 1}/${slides.length}`
  setZoom(false)
}

if (typeof dialog.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-gallery], [data-zoom]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      opener = link
      slides = link.hasAttribute('data-gallery') ? gallery : [link]
      navigation.hidden = slides.length < 2
      showImage(slides.indexOf(link))
      dialog.showModal()
    })
  }
  zoom.addEventListener('click', () => setZoom(!imagePanel.classList.contains('zoomed')))
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close())
  dialog.querySelector('[data-prev]').addEventListener('click', () => showImage(current - 1))
  dialog.querySelector('[data-next]').addEventListener('click', () => showImage(current + 1))
  dialog.addEventListener('close', () => {
    if (document.activeElement === document.body || dialog.contains(document.activeElement)) {
      opener?.focus({ preventScroll: true })
    }
  })
  dialog.addEventListener('click', (event) => {
    if (event.target === imagePanel) dialog.close()
    if (event.target !== dialog) return
    const bounds = dialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close()
  })
  dialog.addEventListener('keydown', (event) => {
    if (slides.length < 2 || imagePanel.classList.contains('zoomed')) return
    if (event.key === 'ArrowLeft') showImage(current - 1)
    if (event.key === 'ArrowRight') showImage(current + 1)
  })
  image.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : undefined
  }, { passive: true })
  image.addEventListener('touchcancel', () => { touchStart = undefined }, { passive: true })
  image.addEventListener('touchend', (event) => {
    const start = touchStart
    touchStart = undefined
    if (!start || slides.length < 2 || imagePanel.classList.contains('zoomed')) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - start.clientX
    const dy = touch.clientY - start.clientY
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showImage(current + (dx < 0 ? 1 : -1))
  }, { passive: true })
}
