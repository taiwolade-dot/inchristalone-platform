// src/pages/FavouritesPage.jsx
import { Link } from 'react-router-dom'
import { Star, BookOpen, Trash2 } from 'lucide-react'
import { useFavourites } from '../hooks/useFavourites'
import { PROMPTS, CATEGORIES } from '../lib/prompts'
import { useAuth } from '../hooks/useAuth'

export default function FavouritesPage() {
  const { favourites, toggle } = useFavourites()
  const { isPremium } = useAuth()

  const favPrompts = PROMPTS.filter(p => favourites.includes(p.id))

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div style={s.headerInner}>
          <Star size={24} color="#c9a84c" fill="#c9a84c" />
          <div>
            <h1 style={s.title}>My Favourites</h1>
            <p style={s.sub}>{favPrompts.length} saved prompt{favPrompts.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      <div style={s.body}>
        {favPrompts.length === 0 ? (
          <div style={s.empty}>
            <Star size={48} style={{ color: 'var(--border)', marginBottom: 16 }} />
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.3rem', color: 'var(--royal-d)', marginBottom: 8 }}>
              No Favourites Yet
            </h3>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>
              Star any prompt from the Prompts page to save it here for quick access.
            </p>
            <Link to="/prompts" style={s.browseBtn}>
              <BookOpen size={15} /> Browse Prompts
            </Link>
          </div>
        ) : (
          <div style={s.grid}>
            {favPrompts.map(p => {
              const locked = p.tier === 'premium' && !isPremium
              const cat    = CATEGORIES.find(c => c.id === p.cat)
              return (
                <div key={p.id} style={s.card}>
                  <div style={s.cardTop}>
                    <span style={s.cardId}>{p.id}</span>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      {p.tier === 'free'
                        ? <span className="tag-free">Free</span>
                        : <span className="tag-premium">Premium</span>
                      }
                      <button style={s.removeBtn} onClick={() => toggle(p.id)} title="Remove">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <h3 style={s.cardTitle}>{p.title}</h3>
                  <p style={s.cardPreview}>
                    {locked ? '🔒 Subscribe to access this prompt.' : p.prompt.slice(0, 100) + '…'}
                  </p>
                  <div style={s.cardCat}>{cat?.icon} {cat?.label}</div>
                  {!locked && (
                    <Link to="/prompts" style={s.useBtn}>Use This Prompt →</Link>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

const s = {
  page: { background: 'var(--bg)', minHeight: '100vh' },
  header: { background: 'linear-gradient(135deg,#0f2447,#1a3a6b)', padding: '28px 24px' },
  headerInner: { maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16 },
  title: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.8rem', fontWeight: 700, color: '#fff' },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.55)' },
  body: { maxWidth: 900, margin: '0 auto', padding: '32px 24px' },
  empty: { textAlign: 'center', padding: '80px 20px' },
  browseBtn: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#1a3a6b,#2656a0)', color: '#fff', padding: '11px 24px', borderRadius: 10, fontSize: 13, fontWeight: 600, textDecoration: 'none' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 },
  card: { background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: 20 },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  cardId: { fontSize: 10, color: 'var(--muted)', fontWeight: 600 },
  cardTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1rem', fontWeight: 600, color: 'var(--royal-d)', marginBottom: 8 },
  cardPreview: { fontSize: 12, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 10 },
  cardCat: { fontSize: 11, color: 'var(--muted)', marginBottom: 14 },
  removeBtn: { background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 4 },
  useBtn: { fontSize: 12, fontWeight: 600, color: 'var(--royal)', textDecoration: 'none' },
}
