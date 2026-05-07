// src/pages/AdminPage.jsx
import { useState, useEffect } from 'react'
import { collection, getDocs, doc, updateDoc, query, orderBy, limit } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { useAuth } from '../hooks/useAuth'
import { Shield, Users, Crown, User, RefreshCw } from 'lucide-react'
import { PROMPTS } from '../lib/prompts'

export default function AdminPage() {
  const { user } = useAuth()
  const [users,    setUsers]    = useState([])
  const [loading,  setLoading]  = useState(true)
  const [updating, setUpdating] = useState(null)

  const loadUsers = async () => {
    setLoading(true)
    try {
      const snap = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc'), limit(100)))
      setUsers(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  useEffect(() => { loadUsers() }, [])

  const setSubscription = async (uid, sub) => {
    setUpdating(uid)
    await updateDoc(doc(db, 'users', uid), { subscription: sub })
    setUsers(prev => prev.map(u => u.id === uid ? { ...u, subscription: sub } : u))
    setUpdating(null)
  }

  const totalUsers    = users.length
  const premiumUsers  = users.filter(u => u.subscription === 'premium').length
  const freeUsers     = users.filter(u => u.subscription === 'free').length

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div style={s.headerInner}>
          <Shield size={24} color="#c9a84c" />
          <div>
            <h1 style={s.title}>Admin Panel</h1>
            <p style={s.sub}>InChristAlone AI Platform · Manage users & subscriptions</p>
          </div>
        </div>
      </div>

      <div style={s.body}>
        {/* Stats */}
        <div style={s.statsRow}>
          <div style={s.stat}>
            <div style={s.statNum}>{totalUsers}</div>
            <div style={s.statLabel}>Total Users</div>
          </div>
          <div style={s.stat}>
            <div style={{ ...s.statNum, color: '#c9a84c' }}>{premiumUsers}</div>
            <div style={s.statLabel}>Premium</div>
          </div>
          <div style={s.stat}>
            <div style={{ ...s.statNum, color: 'var(--muted)' }}>{freeUsers}</div>
            <div style={s.statLabel}>Free</div>
          </div>
          <div style={s.stat}>
            <div style={s.statNum}>{PROMPTS.length}</div>
            <div style={s.statLabel}>Prompts</div>
          </div>
        </div>

        {/* Users Table */}
        <div style={s.tableCard}>
          <div style={s.tableHeader}>
            <h2 style={s.tableTitle}>All Users</h2>
            <button style={s.refreshBtn} onClick={loadUsers} disabled={loading}>
              <RefreshCw size={14} style={loading ? { animation: 'spin 1s linear infinite' } : {}} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div style={s.loading}>Loading users…</div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={s.table}>
                <thead>
                  <tr style={s.thead}>
                    <th style={s.th}>Name / Email</th>
                    <th style={s.th}>Plan</th>
                    <th style={s.th}>Joined</th>
                    <th style={s.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} style={s.tr}>
                      <td style={s.td}>
                        <div style={s.userCell}>
                          <div style={s.avatar}>
                            {(u.displayName || u.email || '?')[0].toUpperCase()}
                          </div>
                          <div>
                            <div style={s.userName}>{u.displayName || 'No name'}</div>
                            <div style={s.userEmail}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={s.td}>
                        {u.subscription === 'premium'
                          ? <span className="tag-premium"><Crown size={9} /> Premium</span>
                          : u.subscription === 'admin'
                          ? <span style={{ ...s.adminTag }}>Admin</span>
                          : <span className="tag-free">Free</span>
                        }
                      </td>
                      <td style={s.td}>
                        <span style={s.dateText}>
                          {u.createdAt?.toDate ? u.createdAt.toDate().toLocaleDateString('en-NG') : 'N/A'}
                        </span>
                      </td>
                      <td style={s.td}>
                        {updating === u.id ? (
                          <span style={{ fontSize: 12, color: 'var(--muted)' }}>Updating…</span>
                        ) : (
                          <div style={s.actions}>
                            {u.subscription !== 'premium' && (
                              <button style={s.actionBtnGold} onClick={() => setSubscription(u.id, 'premium')}>
                                → Premium
                              </button>
                            )}
                            {u.subscription === 'premium' && (
                              <button style={s.actionBtnGrey} onClick={() => setSubscription(u.id, 'free')}>
                                → Free
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && <div style={s.loading}>No users found.</div>}
            </div>
          )}
        </div>

        {/* Admin credentials reminder */}
        <div style={s.infoBox}>
          <Shield size={16} color="var(--royal)" />
          <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
            <strong>Admin credentials:</strong> admin@inchristalone.com · Admin accounts are set by updating the
            Firestore <code>subscription</code> field to <code>"admin"</code> directly in Firebase Console.
          </p>
        </div>
      </div>
    </div>
  )
}

const s = {
  page: { background: 'var(--bg)', minHeight: '100vh' },
  header: { background: 'linear-gradient(135deg,#0f2447,#1a3a6b)', padding: '28px 24px' },
  headerInner: { maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16 },
  title: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.8rem', fontWeight: 700, color: '#fff' },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.55)' },
  body: { maxWidth: 1100, margin: '0 auto', padding: '32px 24px' },
  statsRow: { display: 'flex', gap: 16, marginBottom: 28, flexWrap: 'wrap' },
  stat: { flex: 1, background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 24px', minWidth: 120 },
  statNum: { fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: 'var(--royal-d)' },
  statLabel: { fontSize: 12, color: 'var(--muted)', marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  tableCard: { background: '#fff', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden' },
  tableHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--border)' },
  tableTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.1rem', fontWeight: 700, color: 'var(--royal-d)' },
  refreshBtn: { display: 'flex', alignItems: 'center', gap: 6, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 14px', fontSize: 12, color: 'var(--muted)', cursor: 'pointer' },
  loading: { padding: '40px', textAlign: 'center', color: 'var(--muted)', fontSize: 13 },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: 'var(--surface2)' },
  th: { padding: '10px 20px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.5 },
  tr: { borderBottom: '1px solid var(--border)' },
  td: { padding: '14px 20px', verticalAlign: 'middle' },
  userCell: { display: 'flex', alignItems: 'center', gap: 12 },
  avatar: { width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#1a3a6b,#2656a0)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, flexShrink: 0 },
  userName: { fontSize: 13, fontWeight: 600, color: 'var(--text)' },
  userEmail: { fontSize: 11, color: 'var(--muted)' },
  adminTag: { background: 'rgba(26,58,107,0.08)', color: 'var(--royal)', border: '1px solid rgba(26,58,107,0.2)', padding: '2px 8px', borderRadius: 100, fontSize: 11, fontWeight: 600 },
  dateText: { fontSize: 12, color: 'var(--muted)' },
  actions: { display: 'flex', gap: 8 },
  actionBtnGold: { background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', color: 'var(--gold-d)', padding: '5px 12px', borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: 'pointer' },
  actionBtnGrey: { background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--muted)', padding: '5px 12px', borderRadius: 8, fontSize: 11, cursor: 'pointer' },
  infoBox: { display: 'flex', gap: 12, alignItems: 'flex-start', background: 'rgba(26,58,107,0.04)', border: '1px solid rgba(26,58,107,0.1)', borderRadius: 12, padding: '14px 18px', marginTop: 20 },
}

// ─── NOT FOUND ────────────────────────────────────────────────────────────────
// src/pages/NotFoundPage.jsx  (exported separately below)
