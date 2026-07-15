import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import NocobaseLayout from './layouts/NocobaseLayout'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<NocobaseLayout />}>
          <Route index element={<Navigate to="/queue" replace />} />
          <Route path="queue" element={null} />
          <Route path="call" element={null} />
          <Route path="sub/home" element={null} />
          <Route path="sub/about" element={null} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
