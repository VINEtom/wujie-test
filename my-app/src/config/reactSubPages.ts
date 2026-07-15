export const REACT_SUB_APP_NAME = 'WujieReactSubApp'

export const REACT_SUB_APP_ORIGIN = 'http://localhost:7400'

export const REACT_SUB_PAGES = [
  {
    path: '/sub/home',
    label: '子应用首页',
    url: `${REACT_SUB_APP_ORIGIN}/home`,
  },
  {
    path: '/sub/about',
    label: '子应用关于',
    url: `${REACT_SUB_APP_ORIGIN}/about`,
  },
] as const
