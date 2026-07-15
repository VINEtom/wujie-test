import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import WujieReact from 'wujie-react'
import {
  REACT_SUB_APP_NAME,
  REACT_SUB_APP_ORIGIN,
  REACT_SUB_PAGES,
} from './config/reactSubPages'

WujieReact.setupApp({
  name: REACT_SUB_APP_NAME,
  url: REACT_SUB_APP_ORIGIN,
  attrs: { src: `${window.location.origin}/empty.html` },
})

export default function WujieReactSubApp() {
  const { pathname } = useLocation()

  const url = useMemo(() => {
    const page = REACT_SUB_PAGES.find((item) => item.path === pathname)
    return page?.url ?? REACT_SUB_PAGES[0].url
  }, [pathname])

  return (
    <WujieReact
      key={url}
      width="100%"
      height="100%"
      name={REACT_SUB_APP_NAME}
      url={url}
      attrs={{ src: `${window.location.origin}/empty.html` }}
      sync={true}
    />
  )
}
