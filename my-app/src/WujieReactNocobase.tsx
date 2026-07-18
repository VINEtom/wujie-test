import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import WujieReact from 'wujie-react'
import { NOCOBASE_APP_NAME, NOCOBASE_PAGES } from './config/nocobasePages'

const WUJIE_EMBED_READY_EVENT = 'wujie:embed-ready'
const WUJIE_EMBED_NAVIGATE_EVENT = 'wujie:embed-navigate'

const credentialsFetch = (url: RequestInfo | URL, options?: RequestInit) =>
  fetch(url, { ...options, credentials: 'include' })

const fallbackToken =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInRlbXAiOnRydWUsImlhdCI6MTc4NDA4MDA3Mywic2lnbkluVGltZSI6MTc4NDA4MDA3MzEzNiwiZXhwIjoxNzg0MTY2NDczLCJqdGkiOiIxMmQ3ZDY4MS0yOGE2LTQwNjktYTdiMi0xNmFjNTRmZmUyNzAifQ.w2yGmsbf_C4eR8PSCNZvb7p48_MZX-gFhrRYPEmCeQo'

const portalToken =
  window.sessionStorage.getItem('access_token') ||
  import.meta.env.VITE_PORTAL_TOKEN ||
  ''
const token = import.meta.env.VITE_NOCOBASE_TOKEN || fallbackToken
const withToken = (url: string) => `${url}?token=${token}`
const bootstrapBaseUrl = 'http://localhost:13000/embed/bootstrap'
const bootstrapUrl = portalToken
  ? bootstrapBaseUrl
  : withToken(bootstrapBaseUrl)
const emptyPageUrl = `${window.location.origin}/empty.html`
const authProps = portalToken ? { portalToken } : {}

let embedReady = false
let pendingEmbedPath: string | null = null
let lastEmittedEmbedPath: string | null = null

const emitPendingEmbedPath = () => {
  if (
    !embedReady ||
    !pendingEmbedPath ||
    pendingEmbedPath === lastEmittedEmbedPath
  ) {
    return
  }

  WujieReact.bus.$emit(WUJIE_EMBED_NAVIGATE_EVENT, pendingEmbedPath)
  lastEmittedEmbedPath = pendingEmbedPath
}

WujieReact.bus.$on(WUJIE_EMBED_READY_EVENT, () => {
  embedReady = true
  lastEmittedEmbedPath = null
  emitPendingEmbedPath()
})

WujieReact.preloadApp({
  name: NOCOBASE_APP_NAME,
  url: bootstrapUrl,
  fetch: credentialsFetch,
  attrs: { src: emptyPageUrl },
  exec: true,
  alive: true,
  props: authProps,
})

export default function WujieReactNocobase() {
  const { pathname } = useLocation()
  const page = NOCOBASE_PAGES.find((item) => item.path === pathname)
  const embedPath = page ? new URL(page.url).pathname : null
  const activeEmbedPathRef = useRef<string | null>(null)

  useEffect(() => {
    if (!embedPath || activeEmbedPathRef.current === embedPath) return

    pendingEmbedPath = embedPath
    emitPendingEmbedPath()
    activeEmbedPathRef.current = embedPath
  }, [embedPath])

  const wujieProps = {
    width: '100%',
    height: '100%',
    name: NOCOBASE_APP_NAME,
    url: bootstrapUrl,
    fetch: credentialsFetch,
    attrs: { src: emptyPageUrl },
    alive: true,
    sync: false,
    props: { ...authProps, embedPath },
  }

  return <WujieReact {...wujieProps} />
}
