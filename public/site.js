import { checkoutUrl } from './tracking.js'

// The marketing scripts remain inactive until explicit consent.
const utmify = document.querySelector('#utmify-scripts')
let marketingScriptsStarted = false
function startMarketingScripts() {
  if (marketingScriptsStarted || !utmify) return
  marketingScriptsStarted = true
  for (const snippet of utmify.content.querySelectorAll('script')) {
    const script = document.createElement('script')
    script.textContent = snippet.textContent
    document.head.append(script)
  }
}
window.addEventListener('stl:marketing-consent', startMarketingScripts, { once: true })
// Support consent granted before this module loads. A CMP may set this flag
// only after recording permission, before dispatching the consent event.
if (window.stlMarketingConsent === true) startMarketingScripts()

for (const link of document.querySelectorAll('[data-buy]')) {
  link.href = checkoutUrl(link.href, location.search)
}

const sticky = document.querySelector('.mobile-buy')
const heroBuy = document.querySelector('[data-buy="hero"]')
const bottom = document.querySelector('footer')
const lightbox = document.querySelector('#lightbox')
const purchaseSections = [...document.querySelectorAll('#oferta, #faq')]
const viewport = window.visualViewport
const mobileLayout = matchMedia('(max-width:47.99rem)')
let scrollFrame
function updateSticky() {
  scrollFrame = undefined
  const height = viewport?.height ?? window.innerHeight
  if (!mobileLayout.matches || lightbox.open || (viewport?.scale ?? 1) > 1.02 || height < 300) {
    sticky.hidden = true
    return
  }
  const offset = viewport?.offsetTop ?? 0
  const purchaseSectionVisible = purchaseSections.some((section) => {
    const bounds = section.getBoundingClientRect()
    return bounds.bottom > offset && bounds.top < offset + height
  })
  sticky.hidden = heroBuy.getBoundingClientRect().bottom > offset || purchaseSectionVisible ||
    bottom.getBoundingClientRect().top < offset + height
}
function scheduleSticky() {
  scrollFrame ??= requestAnimationFrame(updateSticky)
}
window.addEventListener('scroll', scheduleSticky, { passive: true })
window.addEventListener('resize', scheduleSticky)
window.addEventListener('pageshow', scheduleSticky)
viewport?.addEventListener('resize', scheduleSticky)
viewport?.addEventListener('scroll', scheduleSticky)
new MutationObserver(scheduleSticky).observe(lightbox, { attributes: true, attributeFilter: ['open'] })
updateSticky()

const showroom = document.querySelector('#galeria')
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    observer.disconnect()
    import('./gallery.js')
  }, { rootMargin: '480px' })
  observer.observe(showroom)
} else {
  import('./gallery.js')
}
