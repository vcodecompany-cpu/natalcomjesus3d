const gallery = [...document.querySelectorAll('[data-gallery]')]
const grid = document.querySelector('#modelos')
const filters = document.querySelector('.filters')
const expand = document.querySelector('[data-expand]')
const status = document.querySelector('[data-gallery-status]')
let category = 'todos'
let expanded = false

function renderGallery(announce = true) {
  grid.toggleAttribute('data-featured', category === 'todos' && !expanded)
  let count = 0
  for (const link of gallery) {
    const matches = link.dataset.gallery.split(' ').includes(category)
    link.hidden = category === 'todos' ? (!expanded && link.hasAttribute('data-extra')) : !matches
    if (!link.hidden) count += 1
  }
  expand.hidden = category !== 'todos'
  expand.textContent = expanded ? 'Ver menos modelos' : 'Ver todos os modelos'
  expand.setAttribute('aria-expanded', String(expanded))
  if (announce) status.textContent = `${count} imagens exibidas na galeria.`
}

filters.hidden = false
renderGallery(false)
filters.addEventListener('click', ({ target }) => {
  const selected = target.closest('button[data-filter]')
  if (!selected) return
  category = selected.dataset.filter
  for (const filter of filters.querySelectorAll('button')) {
    filter.setAttribute('aria-pressed', String(filter === selected))
  }
  renderGallery()
})
expand.addEventListener('click', () => {
  expanded = !expanded
  renderGallery()
  if (expanded) gallery.find((item) => item.hasAttribute('data-extra'))?.focus()
})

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
  position.textContent = `${current + 1} / ${slides.length}`
  setZoom(false)
}

if (typeof dialog.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-gallery], [data-zoom]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      opener = link
      slides = link.hasAttribute('data-gallery') ? gallery.filter((item) => !item.hidden) : [link]
      navigation.hidden = slides.length < 2
      showImage(slides.indexOf(link))
      dialog.showModal()
    })
  }
  zoom.addEventListener('click', () => setZoom(!imagePanel.classList.contains('zoomed')))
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
