// src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, padding: 40, textAlign: 'center' }}>
      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 80, fontWeight: 700, color: 'var(--border)', lineHeight: 1 }}>404</div>
      <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.8rem', color: 'var(--royal-d)' }}>Page Not Found</h2>
      <p style={{ fontSize: 14, color: 'var(--muted)', maxWidth: 360 }}>This page doesn't exist. Let's get you back to your ministry prompts.</p>
      <Link to="/" style={{ background: 'linear-gradient(135deg,#1a3a6b,#2656a0)', color: '#fff', padding: '11px 28px', borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: 'none', marginTop: 8 }}>
        Go Home
      </Link>
    </div>
  )
}
