export function checkoutUrl(base, search) {
  const url = new URL(base)
  const campaign = new URLSearchParams(search)
  for (const key of new Set(campaign.keys())) {
    if (!/^(utm_[a-z0-9_]+|fbclid)$/i.test(key)) continue
    url.searchParams.delete(key)
    for (const value of campaign.getAll(key)) url.searchParams.append(key, value)
  }
  return url.href
}

export function setupPixel(pixelId) {
  if (!/^\d+$/.test(pixelId)) return () => {}

  if (!window.fbq) {
    const pixel = function (...args) {
      if (pixel.callMethod) pixel.callMethod.apply(pixel, args)
      else pixel.queue.push(args)
    }
    pixel.queue = []
    pixel.push = pixel
    pixel.loaded = true
    pixel.version = '2.0'
    window.fbq = window._fbq = pixel

    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.append(script)
  }

  window.fbq('init', pixelId)
  window.fbq('trackSingle', pixelId, 'PageView')
  return (name, params) => window.fbq('trackSingle', pixelId, name, params)
}
