import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { checkTokenStatus, logout } from '../api/auth'

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token')
  const location = useLocation()
  const [status, setStatus] = useState<'checking' | 'valid' | 'invalid'>(
    token ? 'checking' : 'invalid'
  )

  useEffect(() => {
    if (!token) {
      setStatus('invalid')
      return
    }

    checkTokenStatus()
      .then(() => setStatus('valid'))
      .catch(() => {
        logout()
        setStatus('invalid')
      })
  }, [token])

  if (status === 'checking') {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: '#012623' }}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400" />
          <p className="text-white/70 text-sm">جاري التحقق من الجلسة...</p>
        </div>
      </div>
    )
  }

  if (status === 'invalid') {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}
