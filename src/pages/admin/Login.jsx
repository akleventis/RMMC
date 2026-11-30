import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { attempt, auth } from '../../lib/firebase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    auth.authStateReady().then(() => {
      if (auth.currentUser) navigate('/admin/announcements', { replace: true })
    })
  }, [navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const err = await attempt(signInWithEmailAndPassword(auth, email, password))
    setLoading(false)
    if (err) {
      setError('Invalid email or password. Please try again.')
    } else {
      navigate('/admin/announcements', { replace: true })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="glass rounded-[28px] px-7 sm:px-8 py-9 w-full max-w-sm">
        <Link to="/" className="font-sans text-sm text-muted hover:text-green transition-colors no-underline block mb-5">
          ← Return to Website
        </Link>
        <h1 className="text-[28px] font-bold tracking-tight text-ink mb-1">RMMC Admin</h1>
        <p className="font-sans text-muted text-base mb-7">Sign in to manage content</p>

        {error && (
          <div className="bg-danger/10 text-danger text-base font-medium px-4 py-3 rounded-2xl mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-white/80 border border-black/10 rounded-xl px-4 py-3 text-[17px] focus:outline-none focus:border-green focus:ring-4 focus:ring-green/15 transition"
            />
          </div>
          <div>
            <label className="block font-sans text-sm font-medium text-gray-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/80 border border-black/10 rounded-xl px-4 py-3 text-[17px] focus:outline-none focus:border-green focus:ring-4 focus:ring-green/15 transition pr-20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-[15px] font-medium text-green hover:text-green-light"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer bg-green hover:bg-green-light text-white text-[17px] font-semibold py-3.5 rounded-full mt-1 shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
