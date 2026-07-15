import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// 勿用 StrictMode：开发环境双挂载会让 wujie 销毁 sandbox 后仍执行脚本注入，触发 __WUJIE 为 undefined
createRoot(document.getElementById('root')!).render(<App />)
