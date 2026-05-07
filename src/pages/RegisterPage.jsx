// src/pages/RegisterPage.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { UserPlus, Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import { doc, updateDoc } from 'firebase/firestore'
import { updateProfile } from 'firebase/auth'
import { db, auth } from '../lib/firebase'

export default function RegisterPage() {
  const { register, loginWithGoogle } = useAuth()
  const navigate = useNavigate()

  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPw,   setShowPw]   = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true)
    try {
      const cred = await register(email, password)
      await updateProfile(cred.user, { displayName: name })
      await updateDoc(doc(db, 'users', cred.user.uid), { displayName: name })
      navigate('/dashboard')
    } catch (err) {
      setError(friendlyError(err.code))
    }
    setLoading(false)
  }

  const handleGoogle = async () => {
    setError('')
    try {
      await loginWithGoogle()
      navigate('/dashboard')
    } catch (err) {
      setError(friendlyError(err.code))
    }
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logoRow}>
          <div style={s.logoBadge}>ICA</div>
          <div>
            <div style={s.logoName}>InChristAlone</div>
            <div style={s.logoSub}>Digital & AI Solutions</div>
          </div>
        </div>

        <h1 style={s.title}>Create Free Account</h1>
        <p style={s.sub}>Join pastors and church leaders using AI for ministry</p>

        {error && <div style={s.error}>{error}</div>}

        <form onSubmit={handleRegister} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Full Name</label>
            <div style={s.inputWrap}>
              <User size={15} style={s.inputIcon} />
              <input style={s.input} type="text" placeholder="Rev. Taiwo Lade" value={name} onChange={e => setName(e.target.value)} required />
            </div>
          </div>
          <div style={s.field}>
            <label style={s.label}>Email Address</label>
            <div style={s.inputWrap}>
              <Mail size={15} style={s.inputIcon} />
              <input style={s.input} type="email" placeholder="pastor@church.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>
          <div style={s.field}>
            <label style={s.label}>Password</label>
            <div style={s.inputWrap}>
              <Lock size={15} style={s.inputIcon} />
              <input style={s.input} type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="button" style={s.eyeBtn} onClick={() => setShowPw(!showPw)}>
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button style={s.submitBtn} type="submit" disabled={loading}>
            {loading
              ? <span className="spinner" style={{ width:18,height:18,border:'2px solid rgba(255,255,255,0.3)',borderTop:'2px solid #fff',borderRadius:'50%',display:'inline-block' }} />
              : <><UserPlus size={15} /> Create Account</>
            }
          </button>
        </form>

        <div style={s.divider}><span>or</span></div>
        <button style={s.googleBtn} onClick={handleGoogle}>
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20H24v8h11.1C33.4 33.2 29.1 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 20-9 20-20 0-1.3-.1-2.7-.4-4z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.5 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.5 35.5 26.9 36 24 36c-5 0-9.3-2.8-11.1-7l-6.5 5C9.8 39.5 16.5 44 24 44z"/><path fill="#1976D2" d="M43.6 20H24v8h11.1c-.9 2.4-2.5 4.4-4.6 5.8l6.2 5.2C40.5 35.3 44 30.1 44 24c0-1.3-.1-2.7-.4-4z"/></svg>
          Continue with Google
        </button>

        <p style={s.footer}>Already have an account? <Link to="/login" style={s.link}>Sign in</Link></p>
        <p style={{ ...s.footer, fontSize:11, marginTop:10, color:'var(--muted)' }}>
          By creating an account you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  )
}

function friendlyError(code) {
  const map = {
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
  }
  return map[code] || 'Registration failed. Please try again.'
}

const s = {
  page: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' },
  card: { background: '#fff', border: '1px solid var(--border)', borderRadius: 20, padding: '40px 36px', width: '100%', maxWidth: 420, boxShadow: '0 8px 40px rgba(0,0,0,0.08)' },
  logoRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 },
  logoBadge: { width: 44, height: 44, borderRadius: 10, background: 'linear-gradient(135deg,#1a3a6b,#2656a0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 15, color: '#c9a84c' },
  logoName: { fontFamily: "'Cormorant Garamond',serif", fontSize: 17, fontWeight: 700, color: 'var(--royal-d)', lineHeight: 1.2 },
  logoSub: { fontSize: 10, color: 'var(--muted)' },
  title: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.8rem', fontWeight: 700, color: 'var(--royal-d)', marginBottom: 6 },
  sub: { fontSize: 13, color: 'var(--muted)', marginBottom: 28 },
  error: { background: 'rgba(183,28,28,0.06)', border: '1px solid rgba(183,28,28,0.2)', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: 'var(--error)', marginBottom: 20 },
  form: { display: 'flex', flexDirection: 'column', gap: 18 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 12, fontWeight: 600, color: 'var(--royal-d)', textTransform: 'uppercase', letterSpacing: 0.5 },
  inputWrap: { display: 'flex', alignItems: 'center', gap: 10, border: '1px solid var(--border)', borderRadius: 10, padding: '10px 14px', background: 'var(--surface2)' },
  inputIcon: { color: 'var(--muted)', flexShrink: 0 },
  input: { flex: 1, border: 'none', background: 'transparent', fontSize: 14, color: 'var(--text)' },
  eyeBtn: { background: 'none', border: 'none', color: 'var(--muted)', display: 'flex', alignItems: 'center', cursor: 'pointer' },
  submitBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'linear-gradient(135deg,#c9a84c,#e0be78)', color: '#0f2447', border: 'none', borderRadius: 12, padding: '13px', fontSize: 14, fontWeight: 700, cursor: 'pointer', marginTop: 4 },
  divider: { textAlign: 'center', margin: '20px 0', fontSize: 12, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 12 },
  googleBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', border: '1px solid var(--border)', borderRadius: 12, padding: '11px', fontSize: 14, background: '#fff', color: 'var(--text)', cursor: 'pointer' },
  footer: { textAlign: 'center', fontSize: 13, color: 'var(--muted)', marginTop: 20 },
  link: { color: 'var(--royal)', fontWeight: 500, textDecoration: 'none' },
}
