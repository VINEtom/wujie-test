import { NOCOBASE_PAGES } from './nocobasePages'
import { REACT_SUB_PAGES } from './reactSubPages'

export const APP_PAGES = [...NOCOBASE_PAGES, ...REACT_SUB_PAGES]

export const NOCOBASE_PATHS = new Set<string>(
  NOCOBASE_PAGES.map((page) => page.path),
)

export const REACT_SUB_PATHS = new Set<string>(
  REACT_SUB_PAGES.map((page) => page.path),
)
