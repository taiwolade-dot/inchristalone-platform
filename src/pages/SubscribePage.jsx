// src/pages/SubscribePage.jsx
import { useState } from 'react'
import { Crown, CreditCard, Smartphone, Building2, Hash, CheckCircle2, ChevronRight } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { Link } from 'react-router-dom'

const PLANS = [
  {
    id: 'weekly',
    label: 'Weekly Plan',
    price: '₦700',
    period: 'per week',
    description: 'Best for trying it out',
    features: ['Full access to all 160 prompts', 'AI content generation', 'Premium sermon series', 'Counseling frameworks', 'Mission curricula', 'Cancel anytime'],
  },
  {
    id: 'monthly',
    label: 'Monthly Plan',
    price: '₦2,000',
    period: 'per month',
    description: 'Save 28% · Best value',
    features: ['Everything in Weekly', 'Best value for money', 'Ministry team access', 'Priority WhatsApp support', 'Receipt & invoice', 'Renews monthly'],
    featured: true,
  },
]

const METHODS = [
  { id: 'paystack', icon: CreditCard, label: 'Paystack', sub: 'Card, bank transfer, USSD' },
  { id: 'opay',     icon: Smartphone, label: 'OPay',     sub: 'Account: 7035260945 · Taiwo Lade' },
  { id: 'bank',     icon: Building2,  label: 'Bank Transfer', sub: 'Details provided on confirmation' },
  { id: 'ussd',     icon: Hash,       label: 'USSD',     sub: '*737#, *901#, *966#' },
]

export default function SubscribePage() {
  const { user, isPremium } = useAuth()
  const [plan,   setPlan]   = useState('monthly')
  const [method, setMethod] = useState('paystack')
  const [step,   setStep]   = useState(1) // 1=pick plan, 2=pick method, 3=confirm

  const selectedPlan = PLANS.find(p => p.id === plan)

  const handlePay = () => {
    if (method === 'paystack') {
      // In production: load Paystack inline script and call PaystackPop.setup({...})
      alert('Paystack integration: Add your Paystack public key and call the Paystack popup here.')
    } else if (method === 'opay') {
      setStep(3)
    } else if (method === 'bank') {
      setStep(3)
    } else {
      setStep(3)
    }
  }

  if (isPremium) {
    return (
      <div style={s.page}>
        <div style={s.successCard}>
          <CheckCircle2 size={56} color="#2e7d32" />
          <h2 style={s.successTitle}>You're a Premium Subscriber! 🎉</h2>
          <p style={s.successSub}>You have full access to all 160 AI ministry prompts. God bless your ministry!</p>
          <Link to="/prompts" style={s.btnGold}>Go to Prompts <ChevronRight size={16} /></Link>
        </div>
      </div>
    )
  }

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.headerInner}>
          <Crown size={28} color="#c9a84c" />
          <div>
            <h1 style={s.title}>Upgrade to Premium</h1>
            <p style={s.sub}>Unlock all 160 AI ministry prompts for Nigerian church leaders</p>
          </div>
        </div>
      </div>

      <div style={s.body}>
        {/* Step 1: Choose Plan */}
        <div style={s.stepSection}>
          <div style={s.stepHeader}>
            <div style={s.stepNum}>1</div>
            <h2 style={s.stepTitle}>Choose Your Plan</h2>
          </div>
          <div style={s.planGrid}>
            {PLANS.map(p => (
              <div
                key={p.id}
                style={{ ...s.planCard, ...(plan === p.id ? s.planCardActive : {}), ...(p.featured ? s.planCardFeatured : {}) }}
                onClick={() => setPlan(p.id)}
              >
                {p.featured && <div style={s.popularBadge}>Best Value</div>}
                <div style={s.planLabel}>{p.label}</div>
                <div style={s.planPrice}>{p.price}</div>
                <div style={s.planPeriod}>{p.period}</div>
                <div style={s.planDesc}>{p.description}</div>
                <ul style={s.planFeats}>
                  {p.features.map((f, i) => (
                    <li key={i} style={s.planFeat}><CheckCircle2 size={13} color="#2e7d32" /> {f}</li>
                  ))}
                </ul>
                <div style={{ ...s.radio, ...(plan === p.id ? s.radioActive : {}) }}>
                  {plan === p.id && <div style={s.radioDot} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: Choose Payment Method */}
        <div style={s.stepSection}>
          <div style={s.stepHeader}>
            <div style={s.stepNum}>2</div>
            <h2 style={s.stepTitle}>Choose Payment Method</h2>
          </div>
          <div style={s.methodGrid}>
            {METHODS.map(m => (
              <div
                key={m.id}
                style={{ ...s.methodCard, ...(method === m.id ? s.methodActive : {}) }}
                onClick={() => setMethod(m.id)}
              >
                <m.icon size={20} color={method === m.id ? '#1a3a6b' : '#6b6360'} />
                <div>
                  <div style={s.methodLabel}>{m.label}</div>
                  <div style={s.methodSub}>{m.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step 3: Confirm */}
        <div style={s.stepSection}>
          <div style={s.stepHeader}>
            <div style={s.stepNum}>3</div>
            <h2 style={s.stepTitle}>Confirm & Pay</h2>
          </div>
          <div style={s.summary}>
            <div style={s.summaryRow}><span style={s.summaryKey}>Plan</span><span style={s.summaryVal}>{selectedPlan?.label}</span></div>
            <div style={s.summaryRow}><span style={s.summaryKey}>Amount</span><span style={{ ...s.summaryVal, color: '#c9a84c', fontWeight: 700 }}>{selectedPlan?.price}</span></div>
            <div style={s.summaryRow}><span style={s.summaryKey}>Payment</span><span style={s.summaryVal}>{METHODS.find(m=>m.id===method)?.label}</span></div>
            {user && <div style={s.summaryRow}><span style={s.summaryKey}>Account</span><span style={s.summaryVal}>{user.email}</span></div>}

            {method === 'opay' && (
              <div style={s.payInfo}>
                <p><strong>OPay Transfer Details:</strong></p>
                <p>Account Number: <strong>7035260945</strong></p>
                <p>Account Name: <strong>Taiwo Lade</strong></p>
                <p>Amount: <strong>{selectedPlan?.price}</strong></p>
                <p style={{ marginTop: 8, fontSize: 12, color: 'var(--muted)' }}>After payment, send your receipt to our WhatsApp for manual activation.</p>
              </div>
            )}
            {method === 'bank' && (
              <div style={s.payInfo}>
                <p><strong>Bank Transfer:</strong></p>
                <p>Contact us on WhatsApp for bank details after clicking "Proceed".</p>
              </div>
            )}
            {method === 'ussd' && (
              <div style={s.payInfo}>
                <p><strong>USSD Payment:</strong></p>
                <p>GTBank: *737# · Access: *901# · Zenith: *966#</p>
                <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>After payment, send your transaction ID to our WhatsApp.</p>
              </div>
            )}

            {!user
              ? <Link to="/register" style={s.payBtn}>Create Account to Subscribe <ChevronRight size={15} /></Link>
              : <button style={s.payBtn} onClick={handlePay}>
                  <Crown size={15} /> Subscribe — {selectedPlan?.price}
                </button>
            }

            <p style={s.payNote}>
              After payment, send your receipt to <strong>WhatsApp: +234 703 526 0945</strong> for account activation.
              Activation is usually within 1 hour during business hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const s = {
  page: { background: 'var(--bg)', minHeight: '100vh' },
  header: { background: 'linear-gradient(135deg,#0f2447,#1a3a6b)', padding: '28px 24px' },
  headerInner: { maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16 },
  title: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.8rem', fontWeight: 700, color: '#fff' },
  sub: { fontSize: 13, color: 'rgba(255,255,255,0.55)' },
  body: { maxWidth: 800, margin: '0 auto', padding: '32px 24px' },

  stepSection: { marginBottom: 36 },
  stepHeader: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 },
  stepNum: { width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#1a3a6b,#2656a0)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, flexShrink: 0 },
  stepTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--royal-d)' },

  planGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16 },
  planCard: { background: '#fff', border: '2px solid var(--border)', borderRadius: 16, padding: 24, cursor: 'pointer', position: 'relative', transition: 'all 0.2s' },
  planCardActive: { border: '2px solid var(--royal)', boxShadow: '0 4px 20px rgba(26,58,107,0.12)' },
  planCardFeatured: { border: '2px solid rgba(201,168,76,0.4)' },
  popularBadge: { position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#c9a84c,#e0be78)', color: '#0f2447', fontSize: 10, fontWeight: 700, padding: '3px 14px', borderRadius: 100, whiteSpace: 'nowrap', letterSpacing: 1 },
  planLabel: { fontSize: 11, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  planPrice: { fontFamily: "'Cormorant Garamond',serif", fontSize: 36, fontWeight: 700, color: 'var(--royal-d)', lineHeight: 1 },
  planPeriod: { fontSize: 12, color: 'var(--muted)', marginBottom: 4 },
  planDesc: { fontSize: 12, color: 'var(--gold-d)', fontWeight: 500, marginBottom: 16 },
  planFeats: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 },
  planFeat: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--text)' },
  radio: { width: 20, height: 20, borderRadius: '50%', border: '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 'auto' },
  radioActive: { border: '2px solid var(--royal)' },
  radioDot: { width: 10, height: 10, borderRadius: '50%', background: 'var(--royal)' },

  methodGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 12 },
  methodCard: { display: 'flex', alignItems: 'center', gap: 12, background: '#fff', border: '2px solid var(--border)', borderRadius: 12, padding: '14px 16px', cursor: 'pointer', transition: 'all 0.2s' },
  methodActive: { border: '2px solid var(--royal)', background: 'rgba(26,58,107,0.04)' },
  methodLabel: { fontSize: 13, fontWeight: 600, color: 'var(--royal-d)' },
  methodSub: { fontSize: 11, color: 'var(--muted)' },

  summary: { background: '#fff', border: '1px solid var(--border)', borderRadius: 16, padding: 28 },
  summaryRow: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' },
  summaryKey: { fontSize: 13, color: 'var(--muted)' },
  summaryVal: { fontSize: 13, fontWeight: 500, color: 'var(--text)' },
  payInfo: { background: 'rgba(26,58,107,0.04)', border: '1px solid rgba(26,58,107,0.1)', borderRadius: 10, padding: 16, marginTop: 16, fontSize: 13, lineHeight: 1.8, color: 'var(--text)' },
  payBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', background: 'linear-gradient(135deg,#c9a84c,#e0be78)', color: '#0f2447', border: 'none', borderRadius: 12, padding: '14px', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 20, textDecoration: 'none' },
  payNote: { fontSize: 12, color: 'var(--muted)', marginTop: 14, lineHeight: 1.7, textAlign: 'center' },

  successCard: { maxWidth: 480, margin: '80px auto', background: '#fff', border: '1px solid var(--border)', borderRadius: 20, padding: '60px 40px', textAlign: 'center' },
  successTitle: { fontFamily: "'Cormorant Garamond',serif", fontSize: '1.8rem', fontWeight: 700, color: 'var(--royal-d)', margin: '20px 0 12px' },
  successSub: { fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 28 },
  btnGold: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#c9a84c,#e0be78)', color: '#0f2447', padding: '12px 28px', borderRadius: 10, fontWeight: 700, fontSize: 14, textDecoration: 'none' },
}
