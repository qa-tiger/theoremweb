import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { usePageTitle } from '../components/sections'
import { Section } from '../components/ui'
import { site } from '../config/site'
import { submitPartnershipInquiry } from '../lib/api'

const PARTNER_CATEGORIES = [
  {
    code: '01 • BROKERAGES',
    title: 'Multi-Asset & Forex Brokers',
    orgType: 'Forex/CFD Broker',
    body: 'Boost client retention, deposit longevity, and trading volume with structured onboarding academies, live market webinars, and co-branded trading bootcamps.',
    cta: 'Partner as a Broker →',
  },
  {
    code: '02 • PROP FIRMS',
    title: 'Proprietary Trading Firms',
    orgType: 'Prop Firm',
    body: 'Improve evaluation pass rates and reduce funded-account breaches through custom drawdown management modules and challenge-readiness cohorts.',
    cta: 'Partner as a Prop Firm →',
  },
  {
    code: '03 • DIGITAL ASSETS',
    title: 'Crypto Exchanges & Fintechs',
    orgType: 'Crypto Exchange',
    body: 'Transition spot users into confident derivatives and perpetuals traders using institutional order flow, liquidity, and risk-control playbooks.',
    cta: 'Partner as an Exchange →',
  },
  {
    code: '04 • ACADEMIA',
    title: 'Universities & Business Schools',
    orgType: 'University/Institution',
    body: 'Bridge classroom finance theory with live desk execution via campus trading labs, guest institutional workshops, and certified electives in Dubai & Mumbai.',
    cta: 'Academic Partnerships →',
  },
  {
    code: '05 • INSTITUTIONAL',
    title: 'Family Offices & Corporate Desks',
    orgType: 'Family Office',
    body: 'Upskill junior analysts and treasury teams with bespoke executive training in currency hedging, commodities macro, and institutional market structure.',
    cta: 'Request Desk Training →',
  },
  {
    code: '06 • COMMUNITIES',
    title: 'IBs, Affiliates & Trading Hubs',
    orgType: 'IB/Community',
    body: 'Convert community followers into active, educated traders with revenue-share programs, exclusive study toolkits, and co-hosted live sessions.',
    cta: 'Join IB Program →',
  },
]

const PARTNERSHIP_MODELS = [
  {
    num: '1.',
    title: 'White-Label Academy',
    body: "Deploy Theorem's institutional curriculum, video modules, e-books, and calculators under your own brand identity and domain.",
    bestFor: 'Best for: Brokers & Exchanges',
    modelValue: 'White-Label Academy',
  },
  {
    num: '2.',
    title: 'Custom Cohorts & Workshops',
    body: 'Live online or on-site training in Dubai & Mumbai tailored to your audience—covering Forex, Crypto, Equity, Indices, or Commodities.',
    bestFor: 'Best for: Prop Firms, Universities & Desks',
    modelValue: 'Live Cohorts/Workshops',
  },
  {
    num: '3.',
    title: 'Co-Branded Referral & Rev-Share',
    body: 'Offer discounted or sponsored academy access to your users while earning transparent revenue share on enrollments and activity.',
    bestFor: 'Best for: IBs, Fintechs & Communities',
    modelValue: 'Referral/Rev-Share',
  },
]

const ORG_TYPES = [
  'Forex/CFD Broker',
  'Prop Firm',
  'Crypto Exchange',
  'University/Institution',
  'Family Office',
  'IB/Community',
  'Other',
]

const MODEL_OPTIONS = [
  'White-Label Academy',
  'Live Cohorts/Workshops',
  'Referral/Rev-Share',
  'Custom Enterprise',
]

function downloadB2BDeck() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Theorem Academy — B2B & Institutional Partnerships Deck</title>
<style>
  body { font-family: Arial, sans-serif; background: #07070a; color: #f4f4f5; margin: 0; padding: 48px 32px; line-height: 1.6; }
  .wrap { max-width: 820px; margin: 0 auto; }
  .eyebrow { font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #d8dde3; font-weight: 700; }
  h1 { font-size: 32px; margin: 10px 0 12px; color: #ffffff; }
  h2 { font-size: 20px; margin: 32px 0 12px; color: #ffffff; border-bottom: 1px solid #27272a; padding-bottom: 8px; }
  p { color: #d4d4d8; font-size: 14px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; margin-top: 16px; }
  .card { background: #121218; border: 1px solid #27272a; border-radius: 12px; padding: 18px; }
  .card strong { display: block; color: #ffffff; font-size: 15px; margin-bottom: 6px; }
  .tag { font-size: 11px; color: #a1a1aa; font-weight: 700; margin-top: 8px; display: block; }
  .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #27272a; font-size: 12px; color: #a1a1aa; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="eyebrow">Theorem Academy • B2B & Institutional Partnerships</div>
    <h1>Bring institutional trading education to your clients.</h1>
    <p>White-label, curriculum, and referral partnerships for brokerages, prop firms, crypto exchanges, and financial institutions seeking structured multi-asset trader education across Forex, Crypto, Equity, Indices, and Commodities (Dubai & Mumbai).</p>

    <h2>Who We Partner With</h2>
    <div class="grid">
      ${PARTNER_CATEGORIES.map(
        (c) => `<div class="card"><span class="eyebrow">${c.code}</span><strong>${c.title}</strong><p>${c.body}</p></div>`
      ).join('')}
    </div>

    <h2>Partnership Models</h2>
    <div class="grid">
      ${PARTNERSHIP_MODELS.map(
        (m) => `<div class="card"><strong>${m.num} ${m.title}</strong><p>${m.body}</p><span class="tag">${m.bestFor}</span></div>`
      ).join('')}
    </div>

    <div class="footer">
      Theorem Academy • Dubai (Sharjah Media City) & Mumbai (Vasai West)<br />
      Partnerships Desk: partners@theoremacademy.com • WhatsApp: ${site.whatsapp}
    </div>
  </div>
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Theorem-Academy-B2B-Partnership-Deck.html'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function Partners() {
  usePageTitle('Partner With Us')

  const [form, setForm] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    cityRegion: '',
    orgType: 'Forex/CFD Broker',
    preferredModel: 'White-Label Academy',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const scrollToInquiry = (preset = {}) => {
    if (preset.orgType || preset.preferredModel) {
      setForm((prev) => ({ ...prev, ...preset }))
    }
    setSubmitted(false)
    const el = document.getElementById('partnership-inquiry')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await submitPartnershipInquiry(form)
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Unable to submit inquiry right now. Please contact us via email or WhatsApp.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <SEO
        title="Partner With Us — B2B & Institutional Partnerships"
        description="White-label, curriculum, and referral partnerships for brokerages, prop firms, crypto exchanges, universities, and financial institutions across Forex, Crypto, Equity, Indices, and Commodities."
        keywords="forex broker education partnership, white label trading academy, prop firm training partner, crypto exchange education, institutional trading workshops"
      />

      {/* Section 1: Hero Banner */}
      <header className="border-b border-board-line bg-[#050505] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(199,205,214,0.25) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
        <div className="wrap relative z-10 pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-16">
          <div className="grid-12 gap-y-6 sm:gap-y-8 items-end">
            <div className="col-span-4 sm:col-span-8 lg:col-span-7">
              <span className="badge-signal text-[0.65rem] font-bold uppercase tracking-wider py-0.5 px-2.5 mb-3 inline-block">
                THEOREM ACADEMY • B2B & INSTITUTIONAL PARTNERSHIPS
              </span>
              <h1 className="hero-rise font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Bring institutional trading education to your clients.
              </h1>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToInquiry()}
                  className="btn-brand shimmer-button px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-ink shadow-lg cursor-pointer"
                >
                  APPLY FOR PARTNERSHIP
                </button>
                <button
                  type="button"
                  onClick={downloadB2BDeck}
                  className="rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-xs font-bold text-white hover:border-signal hover:text-signal transition cursor-pointer"
                >
                  Download B2B Deck
                </button>
              </div>
            </div>

            <div className="hero-rise col-span-4 sm:col-span-8 lg:col-span-5 lg:col-start-8" style={{ animationDelay: '90ms' }}>
              <p className="text-xs sm:text-sm leading-relaxed text-white/80">
                White-label, curriculum, and referral partnerships for brokerages, prop firms, crypto exchanges, and financial institutions seeking structured multi-asset trader education—without building a training desk from scratch.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Section 2 & 3: Value Proposition Split Header + "Who We Partner With" 6-Card Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#09090b] border-b border-board-line text-white">
        <div className="wrap space-y-10 sm:space-y-12">
          {/* Split Header */}
          <div className="grid-12 gap-y-4 items-end">
            <div className="col-span-4 sm:col-span-8 lg:col-span-6">
              <span className="badge-signal text-[0.65rem] font-bold uppercase tracking-wider py-0.5 px-2">
                Who We Partner With
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Why institutions partner with Theorem.
              </h2>
            </div>
            <div className="col-span-4 sm:col-span-8 lg:col-span-5 lg:col-start-8">
              <p className="text-xs sm:text-sm leading-relaxed text-white/75">
                Built for organizations that want educated, disciplined, and long-term active market participants across Forex, Crypto, Equity, Indices, and Commodities—rather than short-lived sign-ups.
              </p>
            </div>
          </div>

          {/* 6-Card Grid (2 rows of 3) */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNER_CATEGORIES.map((item) => (
              <div
                key={item.code}
                className="card-hover-glow panel flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-[#121218] text-white"
              >
                <div>
                  <span className="inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-signal">
                    {item.code}
                  </span>
                  <h3 className="mt-3.5 font-display text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {item.body}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => scrollToInquiry({ orgType: item.orgType })}
                    className="link-line text-xs font-bold text-signal hover:text-white transition cursor-pointer"
                  >
                    {item.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Partnership Models (3-Column Section Below Cards) */}
      <Section
        tight
        title="Partnership Models."
        intro="Flexible deployment structures designed to fit brokerages, prop firms, exchanges, academic institutions, and trading communities."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {PARTNERSHIP_MODELS.map((model) => (
            <div
              key={model.title}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#14141c] p-6 text-white hover:border-signal/35 transition"
            >
              <div>
                <h3 className="font-display text-xl font-extrabold text-white">
                  <span className="text-signal mr-1.5">{model.num}</span>
                  {model.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                  {model.body}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="rounded-lg border border-signal/30 bg-signal/10 px-2.5 py-1 text-[0.68rem] font-bold text-signal">
                  {model.bestFor}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToInquiry({ preferredModel: model.modelValue })}
                  className="text-xs font-semibold text-white/60 hover:text-white cursor-pointer"
                >
                  Select →
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 5: Bottom Inquiry Form & Final CTA */}
      <section id="partnership-inquiry" className="bg-board text-white border-t border-board-line scroll-mt-24">
        <div className="wrap grid-12 gap-y-8 lg:gap-x-10 py-14 sm:py-16 lg:py-20 items-start">
          {/* Left Side Final CTA Copy */}
          <div className="col-span-4 sm:col-span-8 lg:col-span-5 space-y-5">
            <span className="badge-signal text-[0.65rem] font-bold uppercase tracking-wider py-0.5 px-2.5">
              B2B & Institutional Desk
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to build an institutional education desk for your users?
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-white/75">
              Tell us about your organization and our partnerships team in Dubai or Mumbai will schedule a custom walkthrough within 24 hours.
            </p>

            <div className="pt-2 space-y-3 text-xs text-white/70">
              <div className="rounded-xl border border-white/10 bg-[#121218] p-4 space-y-1.5">
                <p className="font-bold text-white">Direct Partnerships Desk</p>
                <p>Email: <a href="mailto:partners@theoremacademy.com" className="text-signal underline">partners@theoremacademy.com</a></p>
                <p>Phone (UAE): <a href={`tel:${site.phone.replace(/\s+/g, '')}`} className="text-signal underline">{site.phone}</a></p>
                <p>Phone (India): <a href={`tel:${site.phoneIndia.replace(/\s+/g, '')}`} className="text-signal underline">{site.phoneIndia}</a></p>
                <p>WhatsApp: <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-signal underline">{site.whatsapp}</a></p>
              </div>
            </div>
          </div>

          {/* Right Side Inquiry Form */}
          <div className="col-span-4 sm:col-span-8 lg:col-span-7">
            {submitted ? (
              <div role="status" className="rounded-2xl border border-emerald-500/40 bg-[#121218] p-7 sm:p-8 space-y-4">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-2xl text-emerald-400">
                  ✓
                </div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  Partnership Inquiry Received
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Thank you, <strong className="text-white">{form.fullName}</strong>. Our B2B partnerships team in Dubai / Mumbai will review your inquiry for <strong className="text-white">{form.companyName}</strong> ({form.preferredModel}) and respond within 24 hours at <strong className="text-white">{form.workEmail}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-signal underline cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/15 bg-[#121218] p-6 sm:p-8 space-y-4 shadow-2xl"
              >
                {error && (
                  <p role="alert" className="border-l-4 border-bear bg-bear/10 px-4 py-3 text-xs text-bear rounded-r-lg">
                    {error}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label text-xs font-bold text-white/90" htmlFor="p-name">
                      Full Name <span className="text-signal">*</span>
                    </label>
                    <input
                      id="p-name"
                      type="text"
                      required
                      maxLength={80}
                      placeholder="e.g. Alex Mercer"
                      className="field py-2 text-xs sm:text-sm"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label text-xs font-bold text-white/90" htmlFor="p-email">
                      Work Email <span className="text-signal">*</span>
                    </label>
                    <input
                      id="p-email"
                      type="email"
                      required
                      maxLength={100}
                      placeholder="name@company.com"
                      className="field py-2 text-xs sm:text-sm"
                      value={form.workEmail}
                      onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label text-xs font-bold text-white/90" htmlFor="p-company">
                      Company / Institution Name <span className="text-signal">*</span>
                    </label>
                    <input
                      id="p-company"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="e.g. Apex Markets Ltd."
                      className="field py-2 text-xs sm:text-sm"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label text-xs font-bold text-white/90" htmlFor="p-city">
                      City / Region <span className="text-signal">*</span>
                    </label>
                    <input
                      id="p-city"
                      type="text"
                      required
                      maxLength={80}
                      placeholder="e.g. Dubai, UAE / London, UK"
                      className="field py-2 text-xs sm:text-sm"
                      value={form.cityRegion}
                      onChange={(e) => setForm({ ...form, cityRegion: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label text-xs font-bold text-white/90" htmlFor="p-org">
                      Organization Type
                    </label>
                    <select
                      id="p-org"
                      className="field py-2 text-xs sm:text-sm"
                      value={form.orgType}
                      onChange={(e) => setForm({ ...form, orgType: e.target.value })}
                    >
                      {ORG_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-[#121218] text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label text-xs font-bold text-white/90" htmlFor="p-model">
                      Preferred Model
                    </label>
                    <select
                      id="p-model"
                      className="field py-2 text-xs sm:text-sm"
                      value={form.preferredModel}
                      onChange={(e) => setForm({ ...form, preferredModel: e.target.value })}
                    >
                      {MODEL_OPTIONS.map((m) => (
                        <option key={m} value={m} className="bg-[#121218] text-white">
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-2.5 text-xs text-white/75 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      defaultChecked
                      className="mt-0.5 size-4 rounded border-white/20 bg-black/40 text-signal focus:ring-signal"
                    />
                    <span className="leading-relaxed">
                      I consent to Theorem Academy processing my details under our{' '}
                      <Link to="/privacy" target="_blank" className="text-signal underline hover:text-white">
                        Privacy Policy
                      </Link>{' '}
                      to schedule a partnership walkthrough.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-brand shimmer-button w-full py-3 text-xs font-extrabold uppercase tracking-wider text-ink shadow-lg disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? 'Submitting Inquiry…' : 'Submit Partnership Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
