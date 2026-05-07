// src/pages/HomePage.jsx
import { Link } from 'react-router-dom'
import { BookOpen, Crown, Zap, Globe, Shield, Star, ChevronRight } from 'lucide-react'
import { CATEGORIES, PROMPTS } from '../lib/prompts'

const FEATURES = [
  { icon: BookOpen, title: '160+ Ministry Prompts', desc: 'Sermon outlines, prayers, evangelism scripts, pastoral letters — all crafted for Nigerian Baptist ministry life.' },
  { icon: Zap,      title: 'Instant AI Responses',  desc: 'Powered by Claude AI. Get detailed, scripture-grounded content in seconds, not hours.' },
  { icon: Globe,    title: 'Nigerian Context',       desc: 'Every prompt is rooted in Nigerian church culture, Yoruba/Hausa realities, and Baptist tradition.' },
  { icon: Shield,   title: 'Secure & Private',       desc: 'Your ministry data stays yours. Firebase-secured accounts with offline localStorage fallback.' },
  { icon: Star,     title: 'Favourites & Search',    desc: 'Save your most-used prompts, search across all 160 functions, and access them anywhere.' },
  { icon: Crown,    title: 'Flexible Pricing',       desc: '₦700/week or ₦2,000/month. Pay via Paystack, OPay, Bank Transfer, or USSD.' },
]

export default function HomePage() {
  const freeCount    = PROMPTS.filter(p => p.tier === 'free').length
  const premiumCount = PROMPTS.filter(p => p.tier === 'premium').length

  return (
    <div>
      {/* ── HERO ── */}
      <section style={s.hero}>
        <div style={s.heroBg} />
        <div style={s.heroContent}>
          <div style={s.heroBadge}>
            <Zap size={12} style={{ color: '#c9a84c' }} />
            Powered by Claude AI · Built for Nigerian Ministry
          </div>
          <h1 style={s.heroTitle}>
            Ministry Made<br />
            <span style={s.heroAccent}>Powerful</span> with AI
          </h1>
          <p style={s.heroSub}>
            160+ AI prompt functions for Nigerian pastors, church leaders, and ministry workers.
            Sermons, prayers, evangelism, pastoral care — all in one platform.
          </p>
          <div style={s.heroBtns}>
            <Link to="/register" style={s.btnGold}>
              Start Free Today <ChevronRight size={16} />
            </Link>
            <Link to="/prompts" style={s.btnGhost}>
              Browse Prompts
            </Link>
          </div>
          <div style={s.heroStats}>
            <div style={s.stat}><span style={s.statNum}>160+</span><span style={s.statLabel}>AI Prompts</span></div>
            <div style={s.statDiv} />
            <div style={s.stat}><span style={s.statNum}>12</span><span style={s.statLabel}>Categories</span></div>
            <div style={s.statDiv} />
            <div style={s.stat}><span style={s.statNum}>₦700</span><span style={s.statLabel}>per week</span></div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES STRIP ── */}
      <section style={s.strip}>
        <div style={s.stripInner}>
          {CATEGORIES.map(c => (
            <Link key={c.id} to="/prompts" style={s.chip}>
              <span>{c.icon}</span>{c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <h2 style={s.sectionTitle}>Everything You Need for Ministry</h2>
            <p style={s.sectionSub}>One platform. Every ministry need. Deeply Nigerian.</p>
          </div>
          <div style={s.featGrid}>
            {FEATURES.map((f, i) => (
              <div key={i} style={s.featCard}>
                <div style={s.featIcon}><f.icon size={22} color="#1a3a6b" /></div>
                <h3 style={s.featTitle}>{f.title}</h3>
                <p style={s.featDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section style={{ ...s.section, background: '#0f2447' }}>
        <div style={s.container}>
          <div style={s.sectionHead}>
            <h2 style={{ ...s.sectionTitle, color: '#fff' }}>Simple, Affordable Pricing</h2>
            <p style={{ ...s.sectionSub, color: 'rgba(255,255,255,0.6)' }}>Built for the Nigerian church budget</p>
          </div>
          <div style={s.pricingGrid}>
            {/* Free */}
            <div style={s.pricingCard}>
              <div style={s.planBadge}>Free</div>
              <div style={s.planPrice}>₦0</div>
              <div style={s.planPeriod}>forever</div>
              <ul style={s.planFeatures}>
                <li>✓ {freeCount} free prompts</li>
                <li>✓ All 12 categories</li>
                <li>✓ Search & favourites</li>
                <li>✓ Offline access</li>
                <li style={{ color: 'rgba(255,255,255,0.3)' }}>✗ {premiumCount} premium prompts</li>
                <li style={{ color: 'rgba(255,255,255,0.3)' }}>✗ AI chat generation</li>
              </ul>
              <Link to="/register" style={s.planBtnGhost}>Get Started Free</Link>
            </div>

            {/* Weekly */}
            <div style={{ ...s.pricingCard, ...s.pricingCardFeatured }}>
              <div style={s.popularBadge}>Most Popular</div>
              <div style={{ ...s.planBadge, color: '#c9a84c' }}>Weekly</div>
              <div style={{ ...s.planPrice, color: '#c9a84c' }}>₦700</div>
              <div style={s.planPeriod}>per week</div>
              <ul style={s.planFeatures}>
                <li>✓ All 160 prompts</li>
                <li>✓ AI chat generation</li>
                <li>✓ Premium sermon series</li>
                <li>✓ Counseling frameworks</li>
                <li>✓ Mission curricula</li>
                <li>✓ Priority support</li>
              </ul>
              <Link to="/subscribe" style={s.planBtnGold}>Subscribe Weekly</Link>
            </div>

            {/* Monthly */}
            <div style={s.pricingCard}>
              <div style={s.planBadge}>Monthly</div>
              <div style={s.planPrice}>₦2,000</div>
              <div style={s.planPeriod}>per month · save 28%</div>
              <ul style={s.planFeatures}>
                <li>✓ Everything in Weekly</li>
                <li>✓ Best value</li>
                <li>✓ Paystack / OPay / Bank</li>
                <li>✓ USSD payment option</li>
                <li>✓ Receipt & invoice</li>
                <li>✓ Ministry team access</li>
              </ul>
              <Link to="/subscribe" style={s.planBtnGhost}>Subscribe Monthly</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={s.cta}>
        <div style={s.container}>
          <h2 style={s.ctaTitle}>Start Serving Your Church Better Today</h2>
          <p style={s.ctaSub}>Join pastors and church leaders across Nigeria using AI to multiply their ministry impact.</p>
          <Link to="/register" style={s.btnGold}>
            Create Free Account <ChevronRight size={16} />
          </Link>
          <p style={{ marginTop: 16, fontSize: 12, color: 'var(--muted)' }}>
            No credit card required · Cancel anytime · Nigerian payment methods accepted
          </p>
        </div>
      </section>
    </div>
  )
}

const s = {
  hero: { position: 'relative', background: 'linear-gradient(135deg, #0a1628 0%, #1a3a6b 60%, #0f2447 100%)', padding: '80px 24px 100px', overflow: 'hidden', textAlign: 'center' },
  heroBg: { position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(201,168,76,0.08) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' },
  heroContent: { position: 'relative', maxWidth: 720, margin: '0 auto' },
  heroBadge: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 100, padding: '5px 14px', fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 24 },
  heroTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.6rem,7vw,4.2rem)', fontWeight: 700, color: '#fff', lineHeight: 1.1, marginBottom: 20 },
  heroAccent: { color: '#c9a84c' },
  heroSub: { fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, maxWidth: 560, margin: '0 auto 36px' },
  heroBtns: { display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 },
  btnGold: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg, #c9a84c, #e0be78)', color: '#0f2447', padding: '13px 28px', borderRadius: 10, fontWeight: 600, fontSize: 14, textDecoration: 'none' },
  btnGhost: { display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid rgba(255,255,255,0.25)', color: '#fff', padding: '13px 28px', borderRadius: 10, fontSize: 14, textDecoration: 'none' },
  heroStats: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32 },
  stat: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 },
  statNum: { fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: '#c9a84c' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: 1 },
  statDiv: { width: 1, height: 36, background: 'rgba(255,255,255,0.12)' },

  strip: { background: '#fff', borderBottom: '1px solid var(--border)', padding: '14px 24px', overflowX: 'auto' },
  stripInner: { display: 'flex', gap: 8, maxWidth: 1200, margin: '0 auto', flexWrap: 'wrap' },
  chip: { display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 100, fontSize: 12, color: 'var(--royal)', fontWeight: 400, whiteSpace: 'nowrap', textDecoration: 'none', flexShrink: 0 },

  section: { padding: '80px 24px' },
  container: { maxWidth: 1100, margin: '0 auto' },
  sectionHead: { textAlign: 'center', marginBottom: 48 },
  sectionTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.8rem,4vw,2.6rem)', fontWeight: 700, color: 'var(--royal-d)', marginBottom: 12 },
  sectionSub: { fontSize: 15, color: 'var(--muted)' },

  featGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 },
  featCard: { background: '#fff', border: '1px solid var(--border)', borderRadius: 16, padding: 28, transition: 'box-shadow 0.2s' },
  featIcon: { width: 48, height: 48, background: 'rgba(26,58,107,0.06)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  featTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: '1.15rem', fontWeight: 600, color: 'var(--royal-d)', marginBottom: 8 },
  featDesc: { fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 },

  pricingGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24, maxWidth: 900, margin: '0 auto' },
  pricingCard: { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: 32, position: 'relative' },
  pricingCardFeatured: { border: '2px solid #c9a84c', background: 'rgba(201,168,76,0.05)' },
  popularBadge: { position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#c9a84c,#e0be78)', color: '#0f2447', fontSize: 10, fontWeight: 700, padding: '3px 14px', borderRadius: 100, whiteSpace: 'nowrap', letterSpacing: 1 },
  planBadge: { fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 },
  planPrice: { fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 700, color: '#fff', lineHeight: 1 },
  planPeriod: { fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 28 },
  planFeatures: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32, fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  planBtnGold: { display: 'block', textAlign: 'center', background: 'linear-gradient(135deg,#c9a84c,#e0be78)', color: '#0f2447', padding: '12px', borderRadius: 10, fontWeight: 600, fontSize: 13, textDecoration: 'none' },
  planBtnGhost: { display: 'block', textAlign: 'center', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '12px', borderRadius: 10, fontSize: 13, textDecoration: 'none' },

  cta: { padding: '80px 24px', textAlign: 'center', background: 'var(--surface2)' },
  ctaTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.8rem,4vw,2.4rem)', fontWeight: 700, color: 'var(--royal-d)', marginBottom: 12 },
  ctaSub: { fontSize: 15, color: 'var(--muted)', maxWidth: 500, margin: '0 auto 28px' },
}
