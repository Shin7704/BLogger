import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * Tệp khởi chạy (entry point) chính của ứng dụng React.
 * Sử dụng createRoot để tìm thẻ div có id='root' trong index.html và render component App vào đó.
 * StrictMode dùng để kích hoạt cảnh báo các vấn đề tiềm ẩn trong ứng dụng trong môi trường development.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
