import { useEffect, useState } from 'react'
import { sanity } from './sanity'

/**
 * Fetch one document from Sanity. Returns the fallback until the data arrives, and keeps the
 * fallback if the fetch fails, so the page never goes blank. Results are cached per query
 * so the same document isn't fetched twice on a page.
 */
const cache = new Map()
export function useCms(query, fallback = null) {
  const [data, setData] = useState(() => cache.get(query)?.value ?? fallback)
  useEffect(() => {
    let alive = true
    if (cache.get(query)?.value !== undefined) { setData(cache.get(query).value); return }
    const p = cache.get(query)?.promise || sanity.fetch(query).catch(() => null)
    cache.set(query, { promise: p })
    p.then((d) => { if (d) cache.set(query, { value: d }); if (alive && d) setData(d) })
    return () => { alive = false }
  }, [query])
  return data
}

/** Pick the first non-empty value: CMS value if the editor filled it in, otherwise the default. */
export const or = (value, fallback) => (value === undefined || value === null || value === '' ? fallback : value)
