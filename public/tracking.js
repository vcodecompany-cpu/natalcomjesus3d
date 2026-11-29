export function checkoutUrl(base, search) {
  const url = new URL(base)
  const campaign = new URLSearchParams(search)
  for (const key of new Set(campaign.keys())) {
    if (!/^(utm_[a-z0-9_]+|fbclid|src)$/i.test(key) || url.searchParams.has(key)) continue
    for (const value of campaign.getAll(key)) url.searchParams.append(key, value)
  }
  return url.href
}
