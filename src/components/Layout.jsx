// src/components/Layout.jsx
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { BookOpen, Home, Star, Crown, Shield, Menu, X, LogOut, User } from 'lucide-react'

const NAV = [
  { to: '/',           label: 'Home',       icon: Home,    auth: false },
  { to: '/prompts',    label: 'Prompts',    icon: BookOpen, auth: true },
  { to: '/favourites', label: 'Favourites', icon: Star,     auth: true },
  { to: '/subscribe',  label: 'Subscribe',  icon: Crown,    auth: false },
]

export default function Layout() {
  const { user, profile, isAdmin, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const loc = useLocation()

  const handleLogout = async () => {
    await logout()
    navigate('/')
    setOpen(false)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* ── NAVBAR ── */}
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          {/* Logo */}
          <Link to="/" style={styles.logo}>
            <div style={styles.logoBadge}>ICA</div>
            <div>
              <div style={styles.logoName}>InChristAlone</div>
              <div style={styles.logoSub}>Digital & AI Solutions</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div style={styles.navLinks}>
            {NAV.filter(n => !n.auth || user).map(n => (
              <Link key={n.to} to={n.to} style={{
                ...styles.navLink,
                ...(loc.pathname === n.to ? styles.navLinkActive : {})
              }}>
                <n.icon size={15} />
                {n.label}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/admin" style={{
                ...styles.navLink,
                ...(loc.pathname === '/admin' ? styles.navLinkActive : {})
              }}>
                <Shield size={15} />Admin
              </Link>
            )}
          </div>

          {/* Auth buttons desktop */}
          <div style={styles.navAuth}>
            {user ? (
              <>
                <span style={styles.userEmail}>{profile?.displayName || user.email?.split('@')[0]}</span>
                <button onClick={handleLogout} style={styles.btnOutline}>
                  <LogOut size={14} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" style={styles.btnOutline}>Login</Link>
                <Link to="/register" style={styles.btnPrimary}>Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button style={styles.hamburger} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={styles.mobileMenu}>
            {NAV.filter(n => !n.auth || user).map(n => (
              <Link key={n.to} to={n.to} style={styles.mobileLink} onClick={() => setOpen(false)}>
                <n.icon size={16} />{n.label}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/admin" style={styles.mobileLink} onClick={() => setOpen(false)}>
                <Shield size={16} />Admin
              </Link>
            )}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 12, marginTop: 8 }}>
              {user ? (
                <button onClick={handleLogout} style={{ ...styles.mobileLink, border: 'none', background: 'none', width: '100%', textAlign: 'left' }}>
                  <LogOut size={16} />Logout
                </button>
              ) : (
                <>
                  <Link to="/login" style={styles.mobileLink} onClick={() => setOpen(false)}><User size={16} />Login</Link>
                  <Link to="/register" style={{ ...styles.mobileLink, color: '#e0be78', fontWeight: 600 }} onClick={() => setOpen(false)}><Crown size={16} />Get Started Free</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* ── PAGE CONTENT ── */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.footerLogo}>
            <div style={styles.logoBadge}>ICA</div>
            <div>
              <div style={{ ...styles.logoName, color: '#e0be78' }}>InChristAlone</div>
              <div style={{ ...styles.logoSub, color: 'rgba(255,255,255,0.5)' }}>Digital & AI Solutions</div>
            </div>
          </div>
          <p style={styles.footerText}>
            Equipping churches, pastors & young people across Nigeria with Digital & AI skills for the Kingdom
          </p>
          <p style={styles.footerCredit}>
            Rev. Taiwo Lade · Victory Baptist Church, Lokotiye, Nigeria
          </p>
          <p style={styles.footerCredit}>
            © {new Date().getFullYear()} InChristAlone Digital & AI Solutions · All rights reserved
          </p>
        </div>
      </footer>
    </div>
  )
}

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #0f2447 0%, #1a3a6b 100%)',
    boxShadow: '0 2px 20px rgba(0,0,0,0.2)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  navInner: {
    maxWidth: 1200, margin: '0 auto', padding: '0 24px',
    display: 'flex', alignItems: 'center', gap: 24, height: 64,
  },
  logo: { display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 },
  logoBadge: {
    width: 38, height: 38, borderRadius: 8,
    background: 'linear-gradient(135deg, #c9a84c, #e0be78)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 14,
    color: '#0f2447', flexShrink: 0,
  },
  logoName: { fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 700, color: '#fff', lineHeight: 1.2 },
  logoSub: { fontSize: 10, color: 'rgba(255,255,255,0.55)', lineHeight: 1 },
  navLinks: { display: 'flex', gap: 4, flex: 1, '@media(max-width:768px)': { display: 'none' } },
  navLink: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '6px 14px', borderRadius: 8,
    color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: 400,
    transition: 'all 0.2s', textDecoration: 'none',
  },
  navLinkActive: { background: 'rgba(201,168,76,0.15)', color: '#e0be78', fontWeight: 500 },
  navAuth: { display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 },
  userEmail: { fontSize: 12, color: 'rgba(255,255,255,0.6)', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  btnOutline: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '6px 14px', borderRadius: 8, fontSize: 13,
    border: '1px solid rgba(255,255,255,0.25)', background: 'transparent',
    color: '#fff', cursor: 'pointer', textDecoration: 'none',
  },
  btnPrimary: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
    background: 'linear-gradient(135deg, #c9a84c, #e0be78)',
    color: '#0f2447', textDecoration: 'none',
  },
  hamburger: {
    display: 'none', background: 'none', border: 'none', color: '#fff',
    padding: 4, marginLeft: 'auto',
    '@media(max-width:768px)': { display: 'block' },
  },
  mobileMenu: {
    background: '#0f2447', borderTop: '1px solid rgba(255,255,255,0.08)',
    padding: '12px 24px 20px', display: 'flex', flexDirection: 'column', gap: 4,
  },
  mobileLink: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 12px', borderRadius: 8, fontSize: 14,
    color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
  },
  footer: {
    background: 'linear-gradient(135deg, #0a1628 0%, #0f2447 100%)',
    padding: '40px 24px',
  },
  footerInner: { maxWidth: 600, margin: '0 auto', textAlign: 'center' },
  footerLogo: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16 },
  footerText: { fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: 12 },
  footerCredit: { fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 4 },
}
