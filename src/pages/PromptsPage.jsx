// src/pages/PromptsPage.jsx
import { useState, useMemo, useRef } from 'react'
import { Search, Star, StarOff, Copy, Check, Zap, Lock, Filter, X, Maximize2 } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useFavourites } from '../hooks/useFavourites'
import { CATEGORIES, PROMPTS, getPromptsByCategory, searchPrompts } from '../lib/prompts'
import { Link } from 'react-router-dom'

export default function PromptsPage() {
  const { user, isPremium } = useAuth()
  const { toggle, isFav }   = useFavourites()

  const [query,     setQuery]     = useState('')
  const [activeCat, setActiveCat] = useState('all')
  const [tierFilter,setTierFilter]= useState('all')
  const [selected,  setSelected]  = useState(null)   // active prompt
  const [aiResult,  setAiResult]  = useState('')
  const [loading,   setLoading]   = useState(false)
  const [copied,    setCopied]    = useState(false)
  const [variables, setVariables] = useState({})      // user-filled placeholders
  const [fullscreen,setFullscreen]= useState(false)
  const textRef = useRef(null)

  // ── Filter logic ─────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    let list = PROMPTS
    if (query.trim())      list = searchPrompts(query)
    if (activeCat !== 'all') list = list.filter(p => p.cat === activeCat)
    if (tierFilter !== 'all') list = list.filter(p => p.tier === tierFilter)
    return list
  }, [query, activeCat, tierFilter])

  // ── Extract [PLACEHOLDERS] from a prompt ─────────────────────────────────
  const extractVars = (text) => {
    const matches = [...text.matchAll(/\[([^\]]+)\]/g)]
    return [...new Set(matches.map(m => m[1]))]
  }

  const buildPrompt = (p) => {
    let text = p.prompt
    Object.entries(variables).forEach(([k, v]) => {
      if (v) text = text.replaceAll(`[${k}]`, v)
    })
    return text
  }

  // ── Select a prompt ───────────────────────────────────────────────────────
  const selectPrompt = (p) => {
    if (p.tier === 'premium' && !isPremium) return
    setSelected(p)
    setAiResult('')
    setVariables({})
    setFullscreen(false)
  }

  // ── Call Claude AI ────────────────────────────────────────────────────────
  const generate = async () => {
    if (!selected) return
    setLoading(true)
    setAiResult('')
    try {
      const promptText = buildPrompt(selected)
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: 'You are an expert ministry assistant for Nigerian Baptist churches. Provide detailed, scripture-grounded, culturally relevant responses. Format with clear headings and bullet points where helpful.',
          messages: [{ role: 'user', content: promptText }],
        }),
      })
      const data = await res.json()
      const text = data.content?.map(b => b.text || '').join('') || 'No response received.'
      setAiResult(text)
    } catch (err) {
      setAiResult('⚠️ Error connecting to AI. Please check your internet connection and try again.')
    }
    setLoading(false)
  }

  // ── Copy ─────────────────────────────────────────────────────────────────
  const copyPrompt = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const vars = selected ? extractVars(selected.prompt) : []
  const catLabel = CATEGORIES.find(c => c.id === activeCat)?.label || 'All Categories'

  return (
    <div style={s.page}>
      {/* ── HEADER BAR ── */}
      <div style={s.header}>
        <div style={s.headerInner}>
          <h1 style={s.pageTitle}>AI Ministry Prompts</h1>
          <p style={s.pageSub}>{filtered.length} of {PROMPTS.length} prompts · {catLabel}</p>
        </div>
      </div>

      {/* ── SEARCH + FILTERS ── */}
      <div style={s.toolbar}>
        <div style={s.toolbarInner}>
          <div style={s.searchBox}>
            <Search size={16} style={{ color: 'var(--muted)', flexShrink: 0 }} />
            <input
              style={s.searchInput}
              placeholder="Search prompts (sermon, prayer, evangelism…)"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && <button style={s.clearBtn} onClick={() => setQuery('')}><X size={14} /></button>}
          </div>
          <select style={s.select} value={tierFilter} onChange={e => setTierFilter(e.target.value)}>
            <option value="all">All Tiers</option>
            <option value="free">Free Only</option>
            <option value="premium">Premium Only</option>
          </select>
        </div>
      </div>

      <div style={s.body}>
        {/* ── CATEGORY SIDEBAR ── */}
        <aside style={s.sidebar}>
          <button
            style={{ ...s.catBtn, ...(activeCat === 'all' ? s.catBtnActive : {}) }}
            onClick={() => setActiveCat('all')}
          >
            <span>📋</span>All Prompts
            <span style={s.catCount}>{PROMPTS.length}</span>
          </button>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              style={{ ...s.catBtn, ...(activeCat === c.id ? s.catBtnActive : {}) }}
              onClick={() => setActiveCat(c.id)}
            >
              <span>{c.icon}</span>
              <span style={{ flex: 1, textAlign: 'left' }}>{c.label}</span>
              <span style={s.catCount}>{getPromptsByCategory(c.id).length}</span>
            </button>
          ))}
        </aside>

        {/* ── PROMPT GRID ── */}
        <div style={s.main}>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <Search size={40} style={{ color: 'var(--border)', marginBottom: 12 }} />
              <p>No prompts found for "{query}"</p>
            </div>
          ) : (
            <div style={s.grid}>
              {filtered.map(p => {
                const locked = p.tier === 'premium' && !isPremium
                const fav    = isFav(p.id)
                const active = selected?.id === p.id
                return (
                  <div
                    key={p.id}
                    style={{ ...s.card, ...(active ? s.cardActive : {}), ...(locked ? s.cardLocked : {}) }}
                    onClick={() => selectPrompt(p)}
                  >
                    <div style={s.cardTop}>
                      <span style={s.cardId}>{p.id}</span>
                      <div style={s.cardBadges}>
                        {p.tier === 'free'
                          ? <span className="tag-free">Free</span>
                          : <span className="tag-premium"><Crown size={9}/> Premium</span>
                        }
                      </div>
                    </div>
                    <h3 style={s.cardTitle}>{p.title}</h3>
                    <p style={s.cardPreview}>
                      {locked ? '🔒 Subscribe to unlock this premium prompt.' : p.prompt.slice(0, 90) + '…'}
                    </p>
                    <div style={s.cardFooter}>
                      <span style={s.cardCat}>
                        {CATEGORIES.find(c => c.id === p.cat)?.icon} {CATEGORIES.find(c => c.id === p.cat)?.label}
                      </span>
                      <button
                        style={s.favBtn}
                        onClick={e => { e.stopPropagation(); if(!locked) toggle(p.id) }}
                        title={fav ? 'Remove from favourites' : 'Add to favourites'}
                      >
                        {fav ? <Star size={14} fill="#c9a84c" color="#c9a84c" /> : <Star size={14} color="#ccc" />}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* ── PROMPT DETAIL PANEL ── */}
        {selected && (
          <div style={{ ...s.panel, ...(fullscreen ? s.panelFull : {}) }}>
            <div style={s.panelHeader}>
              <div>
                <div style={s.panelId}>{selected.id} · {CATEGORIES.find(c=>c.id===selected.cat)?.label}</div>
                <h2 style={s.panelTitle}>{selected.title}</h2>
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <button style={s.iconBtn} onClick={() => setFullscreen(!fullscreen)} title="Fullscreen">
                  <Maximize2 size={15} />
                </button>
                <button style={s.iconBtn} onClick={() => setSelected(null)} title="Close">
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Prompt text */}
            <div style={s.promptBox}>
              <div style={s.promptLabel}>Prompt Template</div>
              <p style={s.promptText}>{selected.prompt}</p>
              <button style={s.copyBtn} onClick={() => copyPrompt(selected.prompt)}>
                {copied ? <Check size={13}/> : <Copy size={13}/>}
                {copied ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>

            {/* Variable inputs */}
            {vars.length > 0 && (
              <div style={s.varsBox}>
                <div style={s.promptLabel}>Fill in Variables</div>
                {vars.map(v => (
                  <div key={v} style={{ marginBottom: 10 }}>
                    <label style={s.varLabel}>[{v}]</label>
                    <input
                      style={s.varInput}
                      placeholder={`Enter ${v.toLowerCase()}…`}
                      value={variables[v] || ''}
                      onChange={e => setVariables(prev => ({ ...prev, [v]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Generate button */}
            {isPremium ? (
              <button style={s.generateBtn} onClick={generate} disabled={loading}>
                {loading
                  ? <><span className="spinner" style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTop:'2px solid #fff',borderRadius:'50%',display:'inline-block'}} /> Generating…</>
                  : <><Zap size={15}/> Generate with AI</>
                }
              </button>
            ) : (
              <Link to="/subscribe" style={s.lockBtn}>
                <Lock size={14}/> Subscribe to Generate AI Content
              </Link>
            )}

            {/* AI Result */}
            {aiResult && (
              <div style={s.resultBox}>
                <div style={{ ...s.promptLabel, marginBottom: 12 }}>AI Generated Content</div>
                <div style={s.resultText} ref={textRef}>
                  {aiResult.split('\n').map((line, i) => (
                    <p key={i} style={{ marginBottom: line ? 6 : 0 }}>{line}</p>
                  ))}
                </div>
                <button style={s.copyBtn} onClick={() => copyPrompt(aiResult)}>
                  <Copy size={13}/> Copy Result
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

const s = {
  page: { minHeight: '100vh', background: 'var(--bg)' },
  header: { background: 'linear-gradient(135deg,#0f2447,#1a3a6b)', padding: '28px 24px 24px' },
  headerInner: { maxWidth: 1400, margin: '0 auto' },
  pageTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.9rem', fontWeight: 700, color: '#fff', marginBottom: 4 },
  pageSub: { fontSize: 13, color: 'rgba(255,255,255,0.55)' },

  toolbar: { background: '#fff', borderBottom: '1px solid var(--border)', padding: '12px 24px', position: 'sticky', top: 64, zIndex: 50 },
  toolbarInner: { maxWidth: 1400, margin: '0 auto', display: 'flex', gap: 12, alignItems: 'center' },
  searchBox: { flex: 1, display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 14px' },
  searchInput: { flex: 1, border: 'none', background: 'transparent', fontSize: 14, color: 'var(--text)' },
  clearBtn: { background: 'none', border: 'none', color: 'var(--muted)', display: 'flex', alignItems: 'center', padding: 2 },
  select: { padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 10, background: 'var(--surface2)', fontSize: 13, color: 'var(--text)', cursor: 'pointer' },

  body: { maxWidth: 1400, margin: '0 auto', padding: '24px', display: 'flex', gap: 20, alignItems: 'flex-start' },

  sidebar: { width: 220, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 2, position: 'sticky', top: 120 },
  catBtn: { display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', borderRadius: 10, border: 'none', background: 'transparent', fontSize: 12, color: 'var(--muted)', cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left' },
  catBtnActive: { background: 'rgba(26,58,107,0.08)', color: 'var(--royal)', fontWeight: 500 },
  catCount: { marginLeft: 'auto', fontSize: 10, background: 'var(--border)', padding: '1px 6px', borderRadius: 100, color: 'var(--muted)' },

  main: { flex: 1, minWidth: 0 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px,1fr))', gap: 16 },
  empty: { textAlign: 'center', padding: '60px 20px', color: 'var(--muted)', fontSize: 14 },

  card: { background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: 18, cursor: 'pointer', transition: 'all 0.2s', userSelect: 'none' },
  cardActive: { border: '2px solid var(--royal)', boxShadow: '0 4px 20px rgba(26,58,107,0.12)' },
  cardLocked: { opacity: 0.65 },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardId: { fontSize: 10, color: 'var(--muted)', fontWeight: 600, letterSpacing: 0.5 },
  cardBadges: { display: 'flex', gap: 4 },
  cardTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1rem', fontWeight: 600, color: 'var(--royal-d)', marginBottom: 6, lineHeight: 1.3 },
  cardPreview: { fontSize: 11.5, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 12 },
  cardFooter: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  cardCat: { fontSize: 10, color: 'var(--muted)' },
  favBtn: { background: 'none', border: 'none', display: 'flex', alignItems: 'center', padding: 4 },

  panel: { width: 380, flexShrink: 0, background: '#fff', border: '1px solid var(--border)', borderRadius: 16, padding: 24, position: 'sticky', top: 120, maxHeight: 'calc(100vh - 140px)', overflowY: 'auto' },
  panelFull: { position: 'fixed', inset: 80, width: 'auto', maxWidth: 800, margin: '0 auto', zIndex: 200, boxShadow: '0 20px 80px rgba(0,0,0,0.25)' },
  panelHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, gap: 12 },
  panelId: { fontSize: 10, color: 'var(--muted)', fontWeight: 600, letterSpacing: 0.5, marginBottom: 4 },
  panelTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--royal-d)', lineHeight: 1.2 },
  iconBtn: { background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 8px', display: 'flex', alignItems: 'center', color: 'var(--muted)', cursor: 'pointer' },

  promptBox: { background: 'rgba(26,58,107,0.03)', border: '1px solid rgba(26,58,107,0.1)', borderRadius: 12, padding: 16, marginBottom: 16, position: 'relative' },
  promptLabel: { fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--muted)', marginBottom: 8 },
  promptText: { fontSize: 12.5, color: 'var(--text)', lineHeight: 1.7 },
  copyBtn: { display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 12px', fontSize: 12, color: 'var(--royal)', cursor: 'pointer' },

  varsBox: { background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 12, padding: 16, marginBottom: 16 },
  varLabel: { fontSize: 11, fontWeight: 600, color: 'var(--gold-d)', display: 'block', marginBottom: 4 },
  varInput: { width: '100%', padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, color: 'var(--text)', background: '#fff' },

  generateBtn: { width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'linear-gradient(135deg,#1a3a6b,#2656a0)', color: '#fff', border: 'none', borderRadius: 12, padding: '13px', fontSize: 14, fontWeight: 600, cursor: 'pointer', marginBottom: 16 },
  lockBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.3)', color: 'var(--gold-d)', borderRadius: 12, padding: '12px', fontSize: 13, fontWeight: 500, marginBottom: 16, textDecoration: 'none' },

  resultBox: { background: 'rgba(26,58,107,0.03)', border: '1px solid rgba(26,58,107,0.1)', borderRadius: 12, padding: 16 },
  resultText: { fontSize: 12.5, color: 'var(--text)', lineHeight: 1.75, maxHeight: 300, overflowY: 'auto' },
}
