import { NavLink, useLocation } from 'react-router-dom'
import { APP_PAGES, NOCOBASE_PATHS } from '../config/appPages'
import WujieReactNocobase from '../WujieReactNocobase'
import WujieReactSubApp from '../WujieReactSubApp'

export default function NocobaseLayout() {
  const { pathname } = useLocation()
  const isNocobaseRoute = NOCOBASE_PATHS.has(pathname)

  return (
    <div className="nocobase-layout">
      <nav className="nocobase-tabs" aria-label="应用页面切换">
        {APP_PAGES.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            end
            className={({ isActive }) =>
              `nocobase-tab${isActive ? ' nocobase-tab--active' : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <main className="nocobase-content">
        {/* Keep alive hosts connected; detaching NocoBase clears its internal KeepAlive slot. */}
        <div
          aria-hidden={!isNocobaseRoute}
          style={{ position: 'absolute', inset: 0, visibility: isNocobaseRoute ? 'visible' : 'hidden' }}
        >
          <WujieReactNocobase />
        </div>
        <div
          aria-hidden={isNocobaseRoute}
          style={{ position: 'absolute', inset: 0, visibility: isNocobaseRoute ? 'hidden' : 'visible' }}
        >
          <WujieReactSubApp />
        </div>
      </main>
    </div>
  )
}
