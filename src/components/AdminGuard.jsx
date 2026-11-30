import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../lib/firebase'

export default function AdminGuard({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => onAuthStateChanged(auth, setUser), [])

  if (user === undefined) {
    return <div className="min-h-screen flex items-center justify-center text-muted font-sans">Loading…</div>
  }

  return user ? children : <Navigate to="/admin/login" replace />
}
