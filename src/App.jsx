import { Outlet } from '@tanstack/react-router'
import { Toaster } from 'sonner'
import { useAppStore } from './store/appStore'

export default function App() {
  const theme = useAppStore(s => s.theme)

  const toastStyle = theme === 'dark'
    ? { background: '#16161e', border: '1px solid rgba(255,255,255,0.08)', color: '#f1f5f9', borderRadius: '12px' }
    : { background: '#ffffff', border: '1px solid #cbd5e1', color: '#0f172a', borderRadius: '12px' }

  return (
    <div className="min-h-screen bg-bg-primary">
      <Outlet />
      <Toaster position="top-center" toastOptions={{ style: toastStyle }} />
    </div>
  )
}
