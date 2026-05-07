// src/pages/DashboardPage.jsx
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useFavourites } from '../hooks/useFavourites'
import { PROMPTS, CATEGORIES } from '../lib/prompts'
import { BookOpen, Star, Crown, Zap, ChevronRight, TrendingUp, Users, Globe } from 'lucide-react'

export default function DashboardPage() {
  const { user, profile, isPremium, subscription } = useAuth()
  const { favourites } = useFavourites()

  const freeCount    = PROMPTS.filter(p => p.tier === 'free').length
  const premiumCount = PROMPTS.filter(p => p.tier === 'premium').length
  const accessible   = isPremium ? PROMPTS.length : freeCount

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const name = profile?.displayName || user?.email?.split('@')[0] || 'Pastor'

  const QUICK_ACTIONS = [
    { to: '/prompts', label: 'Browse All Prompts', icon: BookOpen, color: '#1a3a6b', sub: `${accessible} prompts available` },
    { to: '/favourites', label: 'My Favourites', icon: Star, color: '#c9a84c', sub: `${favourites.length} saved` },
    { to: '/subscribe', label: isPremium ? 'Manage Subscription' : 'Upgrade to Premium', icon: Crown, color: '#2e7d32', sub: isPremium ? 'Active subscription' : '₦700/week · ₦2,000/month' },
  ]

  const FEATURED = PROMPTS.filter(p => p.tier === 'free').slice(0, 6)

  return (
    <div style={s.page}>
      {/* ── WELCOME BANNER ── */}
      <div style={s.banner}>
        <div style={s.bannerContent}>
          <div style={s.greeting}>
            <div style={s.greetingText}>
              {greeting()}, <span style={{ color: '#c9a84c' }}>{name}</span> 🙏
            </div>
            <p style={s.greetingSub}>
              {isPremium
                ? `You have full access to all ${PROMPTS.length} ministry prompts.`
                : `You have access to ${freeCount} free prompts. Upgrade for ${premiumCount} more premium prompts.`
              }
            </p>
          </div>
          <div style={s.bannerBadge}>
            <div style={s.subBadge}>
              {isPremium ? '✦ Premium' : '◇ Free Plan'}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={s.statsRow}>
          <div style={s.stat}>
            <div style={s.statNum}>{PROMPTS.length}</div>
            <div style={s.statLabel}>Total Prompts</div>
          </div>
          <div style={s.statDivider} />
          <div style={s.stat}>
            <div style={s.statNum}>{accessible}</div>
            <div style={s.statLabel}>You Can Access</div>
          </div>
          <div style={s.statDivider} />
          <div style={s.stat}>
            <div style={s.statNum}>{favourites.length}</div>
            <div style={s.statLabel}>Favourites</div>
          </div>
          <div style={s.statDivider} />
          <div style={s.stat}>
            <div style={s.statNum}>{CATEGORIES.length}</div>
            <div style={s.statLabel}>Categories</div>
          </div>
        </div>
      </div>

      <div style={s.body}>
        {/* ── QUICK ACTIONS ── */}
        <section style={s.section}>
          <h2 style={s.sectionTitle}>Quick Actions</h2>
          <div style={s.qaGrid}>
            {QUICK_ACTIONS.map((q, i) => (
              <Link key={i} to={q.to} style={s.qaCard}>
                <div style={{ ...s.qaIcon, background: q.color + '18', border: `1px solid ${q.color}30` }}>
                  <q.icon size={22} color={q.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={s.qaLabel}>{q.label}</div>
                  <div style={s.qaSub}>{q.sub}</div>
                </div>
                <ChevronRight size={16} style={{ color: 'var(--muted)' }} />
              </Link>
            ))}
          </div>
        </section>

        {/* ── UPGRADE BANNER (free users only) ── */}
        {!isPremium && (
          <section style={s.section}>
            <div style={s.upgradeBanner}>
              <div style={s.upgradeBannerLeft}>
                <Crown size={28} color="#c9a84c" />
                <div>
                  <div style={s.upgradeTitle}>Unlock All {premiumCount} Premium Prompts</div>
                  <div style={s.upgradeSub}>
                    Sermon series, counseling frameworks, mission curricula, AI generation — all for ₦700/week or ₦2,000/month.
                  </div>
                </div>
              </div>
              <Link to="/subscribe" style={s.upgradeBtn}>Subscribe Now</Link>
            </div>
          </section>
        )}

        {/* ── FEATURED PROMPTS ── */}
        <section style={s.section}>
          <div style={s.sectionHead}>
            <h2 style={s.sectionTitle}>Featured Free Prompts</h2>
            <Link to="/prompts" style={s.seeAll}>See All <ChevronRight size={13} /></Link>
          </div>
          <div style={s.promptGrid}>
            {FEATURED.map(p => (
              <Link key={p.id} to="/prompts" style={s.promptCard}>
                <div style={s.promptCardTop}>
                  <span style={s.promptId}>{p.id}</span>
                  <span className="tag-free">Free</span>
                </div>
                <div style={s.promptTitle}>{p.title}</div>
                <div style={s.promptCat}>
                  {CATEGORIES.find(c => c.id === p.cat)?.icon} {CATEGORIES.find(c => c.id === p.cat)?.label}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── CATEGORIES GRID ── */}
        <section style={s.section}>
          <h2 style={s.sectionTitle}>Browse by Ministry Area</h2>
          <div style={s.catGrid}>
            {CATEGORIES.map(c => (
              <Link key={c.id} to="/prompts" style={s.catCard}>
                <span style={s.catIcon}>{c.icon}</span>
                <span style={s.catLabel}>{c.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── MINISTRY TIPS ── */}
        <section style={s.section}>
          <h2 style={s.sectionTitle}>Platform Tips</h2>
          <div style={s.tipGrid}>
            {[
              { icon: <Zap size={16} color="#1a3a6b" />, tip: 'Fill in [VARIABLES] in a prompt to personalize it before generating AI content.' },
              { icon: <Star size={16} color="#c9a84c" />, tip: 'Star your most-used prompts to save them in Favourites for quick access.' },
              { icon: <TrendingUp size={16} color="#2e7d32" />, tip: 'Premium subscribers can generate full AI content from any prompt with one click.' },
              { icon: <Globe size={16} color="#7b1fa2" />, tip: 'All prompts work offline — your favourites are saved to your device automatically.' },
            ].map((t, i) => (
              <div key={i} style={s.tip}>
                <div style={s.tipIcon}>{t.icon}</div>
                <p style={s.tipText}>{t.tip}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

const s = {
  page: { background: 'var(--bg)', minHeight: '100vh' },
  banner: { background: 'linear-gradient(135deg,#0f2447,#1a3a6b)', padding: '40px 24px 32px' },
  bannerContent: { maxWidth: 900, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 },
  greeting: {},
  greetingText: { fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(1.5rem,4vw,2rem)', fontWeight: 700, color: '#fff', marginBottom: 8 },
  greetingSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 },
  bannerBadge: { flexShrink: 0 },
  subBadge: { background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 100, padding: '6px 16px', fontSize: 12, fontWeight: 600, color: '#e0be78', letterSpacing: 1 },
  statsRow: { maxWidth: 900, margin: '0 auto', display: 'flex', gap: 0, background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '20px 32px', flexWrap: 'wrap' },
  stat: { flex: 1, textAlign: 'center', minWidth: 80 },
  statNum: { fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 700, color: '#c9a84c', lineHeight: 1 },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  statDivider: { width: 1, background: 'rgba(255,255,255,0.1)', margin: '0 16px' },

  body: { maxWidth: 900, margin: '0 auto', padding: '32px 24px' },
  section: { marginBottom: 40 },
  sectionHead: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.3rem', fontWeight: 700, color: 'var(--royal-d)', marginBottom: 16 },
  seeAll: { display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--royal)', fontWeight: 500, textDecoration: 'none' },

  qaGrid: { display: 'flex', flexDirection: 'column', gap: 12 },
  qaCard: { display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px', textDecoration: 'none', transition: 'box-shadow 0.2s' },
  qaIcon: { width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  qaLabel: { fontSize: 14, fontWeight: 600, color: 'var(--royal-d)', marginBottom: 2 },
  qaSub: { fontSize: 12, color: 'var(--muted)' },

  upgradeBanner: { background: 'linear-gradient(135deg,#0f2447,#1a3a6b)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 16, padding: '24px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' },
  upgradeBannerLeft: { display: 'flex', alignItems: 'flex-start', gap: 16, flex: 1 },
  upgradeTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 4 },
  upgradeSub: { fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 },
  upgradeBtn: { background: 'linear-gradient(135deg,#c9a84c,#e0be78)', color: '#0f2447', padding: '10px 24px', borderRadius: 10, fontSize: 13, fontWeight: 700, textDecoration: 'none', flexShrink: 0 },

  promptGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 14 },
  promptCard: { background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: 18, textDecoration: 'none', display: 'block', transition: 'box-shadow 0.2s' },
  promptCardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  promptId: { fontSize: 10, color: 'var(--muted)', fontWeight: 600 },
  promptTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '0.95rem', fontWeight: 600, color: 'var(--royal-d)', marginBottom: 8, lineHeight: 1.3 },
  promptCat: { fontSize: 11, color: 'var(--muted)' },

  catGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 10 },
  catCard: { display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 16px', textDecoration: 'none', transition: 'border-color 0.2s' },
  catIcon: { fontSize: 18 },
  catLabel: { fontSize: 12, fontWeight: 500, color: 'var(--royal-d)', lineHeight: 1.3 },

  tipGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 14 },
  tip: { background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '16px', display: 'flex', gap: 12, alignItems: 'flex-start' },
  tipIcon: { width: 32, height: 32, borderRadius: 8, background: 'var(--surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  tipText: { fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.6 },
}
