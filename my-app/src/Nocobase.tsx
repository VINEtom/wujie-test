import { useEffect, useRef } from 'react'
import { destroyApp, setupApp, startApp } from 'wujie'

const NOCOBASE_URL = 'http://localhost:13000/'
// iframe srcdoc trick 失败时的兜底页，避免回退到主应用导致 __WUJIE 被清空
const EMPTY_PAGE = `${window.location.origin}/empty.html`

const credentialsFetch = (url: RequestInfo | URL, options?: RequestInit) =>
  fetch(url, { ...options, credentials: 'include' })

setupApp({
  name: 'nocobase',
  url: NOCOBASE_URL,
  fetch: credentialsFetch,
  attrs: { src: EMPTY_PAGE },
})

export default function Nocobase() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    void startApp({
      name: 'nocobase',
      url: NOCOBASE_URL,
      el,
      fetch: credentialsFetch,
      attrs: { src: EMPTY_PAGE },
      loadError: (url: string, error: Error) => {
        console.error('[wujie] NocoBase load failed:', url, error)
      },
    })

    return () => {
      void destroyApp('nocobase')
    }
  }, [])

  return <div ref={containerRef} style={{ width: '100%', height: '100vh' }} />
}
