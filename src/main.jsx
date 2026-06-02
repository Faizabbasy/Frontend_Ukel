import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/index' // <-- Jalur file router eksternalmu
import { AuthProvider } from './contexts/AuthContext' // <-- Import AuthProvider pusat
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 🔴 WAJIB: AuthProvider harus membungkus RouterProvider */}
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
)