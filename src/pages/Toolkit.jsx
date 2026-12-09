import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'
import { FinalCta, PageHeader, usePageTitle } from '../components/sections'
import { Section } from '../components/ui'

// Shared quick-switcher bar across all 5 Knowledge Toolkit pages
const TOOLKIT_TABS = [
  { label: 'Free E-books & Guides', to: '/ebooks', icon: '📘' },
  { label: 'Trading Calculators', to: '/calculators', icon: '🧮' },
  { label: 'Templates & Checklists', to: '/templates', icon: '✅' },
  { label: 'Market Sessions & Calendar', to: '/sessions', icon: '🕒' },
  { label: 'Institutional Glossary', to: '/glossary', icon: '📖' },
]

function ToolkitTabs() {
  const { pathname } = useLocation()
  return (
    <div className="border-b border-white/10 bg-[#0b0b10]">
      <div className="wrap py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {TOOLKIT_TABS.map((tab) => {
          const active = pathname === tab.to
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                active
                  ? 'bg-signal text-black shadow-sm'
                  : 'border border-white/10 bg-white/5 text-white/75 hover:border-signal/40 hover:text-white'
              }`}
            >
              <span aria-hidden="true">{tab.icon}</span>
              <span>{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

// ============================================================================
// 2. TRADING CALCULATORS
// ============================================================================

const INSTRUMENTS = [
  { id: 'EURUSD', label: 'EUR/USD (Major FX)', pipValuePerLot: 10, unitLabel: 'Pips' },
  { id: 'GBPUSD', label: 'GBP/USD (Major FX)', pipValuePerLot: 10, unitLabel: 'Pips' },
  { id: 'USDJPY', label: 'USD/JPY (Yen Pair)', pipValuePerLot: 6.7, unitLabel: 'Pips' },
  { id: 'XAUUSD', label: 'XAU/USD (Gold)', pipValuePerLot: 10, unitLabel: 'Pips (0.10)' },
  { id: 'US100', label: 'NAS100 / US30 (Indices)', pipValuePerLot: 1, unitLabel: 'Points' },
  { id: 'BTCUSD', label: 'BTC/USD (Crypto)', pipValuePerLot: 1, unitLabel: 'USD Move' },
]

export function TradingCalculators() {
  usePageTitle('Trading Calculators')

  // Position Size Calculator State
  const [balance, setBalance] = useState(10000)
  const [riskPct, setRiskPct] = useState(1)
  const [stopLossPips, setStopLossPips] = useState(20)
  const [instrumentId, setInstrumentId] = useState('EURUSD')

  const instrument = INSTRUMENTS.find((i) => i.id === instrumentId) || INSTRUMENTS[0]

  const posMetrics = useMemo(() => {
    const bal = Math.max(0, Number(balance) || 0)
    const pct = Math.max(0, Number(riskPct) || 0)
    const sl = Math.max(0.1, Number(stopLossPips) || 0.1)

    const riskAmount = (bal * pct) / 100
    const standardLots = riskAmount / (sl * instrument.pipValuePerLot)
    const miniLots = standardLots * 10
    const microLots = standardLots * 100
    const units = Math.round(standardLots * 100000)

    return {
      riskAmount,
      standardLots: Number.isFinite(standardLots) ? standardLots : 0,
      miniLots: Number.isFinite(miniLots) ? miniLots : 0,
      microLots: Number.isFinite(microLots) ? microLots : 0,
      units: Number.isFinite(units) ? units : 0,
      isHighRisk: pct > 2,
    }
  }, [balance, riskPct, stopLossPips, instrument])

  // Risk-to-Reward & Expectancy Calculator State
  const [direction, setDirection] = useState('long')
  const [entryPrice, setEntryPrice] = useState('1.0850')
  const [slPrice, setSlPrice] = useState('1.0820')
  const [tpPrice, setTpPrice] = useState('1.0940')
  const [winRate, setWinRate] = useState(45)

  const rrMetrics = useMemo(() => {
    const e = parseFloat(entryPrice) || 0
    const s = parseFloat(slPrice) || 0
    const t = parseFloat(tpPrice) || 0

    const riskDist = direction === 'long' ? e - s : s - e
    const rewardDist = direction === 'long' ? t - e : e - t
    const valid = riskDist > 0 && rewardDist > 0
    const rrRatio = valid ? rewardDist / riskDist : 0
    const breakEvenWinRate = valid ? (1 / (1 + rrRatio)) * 100 : 0
    const wr = Math.min(100, Math.max(0, Number(winRate) || 0)) / 100
    const expectancyR = valid ? wr * rrRatio - (1 - wr) * 1 : 0

    return {
      valid,
      riskDist: Math.abs(riskDist),
      rewardDist: Math.abs(rewardDist),
      rrRatio,
      breakEvenWinRate,
      expectancyR,
    }
  }, [direction, entryPrice, slPrice, tpPrice, winRate])

  return (
    <>
      <SEO
        title="Trading Calculators — Position Size & Risk-Reward"
        description="Institutional position size calculator, lot calculator, and risk-to-reward expectancy tool for Forex, Gold, Indices, and Crypto traders."
        keywords="forex position size calculator, lot size calculator, risk reward calculator, prop firm risk calculator"
      />
      <PageHeader
        title="Trading Calculators."
        intro="Precision risk sizing separates funded traders from gamblers. Calculate exact lot sizes, stop-loss exposure, and statistical expectancy before placing any order."
      />
      <ToolkitTabs />

      <Section
        title="Risk & Expectancy Suite."
        intro="Use both institutional calculators below to standardize your position sizing and verify minimum R:R thresholds."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Calculator 1: Position Size Calculator */}
          <div className="rounded-2xl border border-white/10 bg-[#121218] p-6 sm:p-7 space-y-6">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="badge-signal text-[0.65rem] font-bold uppercase tracking-wider py-0.5 px-2">
                  Tool 01
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  Position Size Calculator
                </h3>
                <p className="mt-1 text-xs text-white/60">
                  Compute exact lots based on your account equity and stop-loss distance.
                </p>
              </div>
              <span className="text-2xl" aria-hidden="true">🧮</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label text-xs font-bold text-white/90" htmlFor="calc-balance">
                  Account Balance (USD)
                </label>
                <input
                  id="calc-balance"
                  type="number"
                  min="10"
                  step="100"
                  className="field py-2 text-sm"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                />
              </div>

              <div>
                <label className="label text-xs font-bold text-white/90" htmlFor="calc-instrument">
                  Instrument
                </label>
                <select
                  id="calc-instrument"
                  className="field py-2 text-sm"
                  value={instrumentId}
                  onChange={(e) => setInstrumentId(e.target.value)}
                >
                  {INSTRUMENTS.map((inst) => (
                    <option key={inst.id} value={inst.id} className="bg-[#121218] text-white">
                      {inst.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="label text-xs font-bold text-white/90" htmlFor="calc-risk">
                    Risk Per Trade (%)
                  </label>
                  <div className="flex gap-1 mb-1">
                    {[0.5, 1, 2].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setRiskPct(preset)}
                        className={`rounded px-1.5 py-0.5 text-[0.65rem] font-bold transition ${
                          Number(riskPct) === preset
                            ? 'bg-signal text-black'
                            : 'bg-white/10 text-white/70 hover:text-white'
                        }`}
                      >
                        {preset}%
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id="calc-risk"
                  type="number"
                  min="0.1"
                  max="100"
                  step="0.1"
                  className="field py-2 text-sm"
                  value={riskPct}
                  onChange={(e) => setRiskPct(e.target.value)}
                />
              </div>

              <div>
                <label className="label text-xs font-bold text-white/90" htmlFor="calc-sl">
                  Stop Loss ({instrument.unitLabel})
                </label>
                <input
                  id="calc-sl"
                  type="number"
                  min="0.1"
                  step="0.5"
                  className="field py-2 text-sm"
                  value={stopLossPips}
                  onChange={(e) => setStopLossPips(e.target.value)}
                />
              </div>
            </div>

            {/* Output Card */}
            <div className="rounded-xl border border-signal/35 bg-black/50 p-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  Recommended Lot Size
                </span>
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-signal">
                  {posMetrics.standardLots.toFixed(2)} <span className="text-sm font-bold text-white/70">Lots</span>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-3 text-center">
                <div>
                  <span className="block text-[0.65rem] uppercase tracking-wider text-white/50">Risk Amount</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">${posMetrics.riskAmount.toFixed(2)}</span>
                </div>
                <div>
                  <span className="block text-[0.65rem] uppercase tracking-wider text-white/50">Mini Lots</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">{posMetrics.miniLots.toFixed(2)}</span>
                </div>
                <div>
                  <span className="block text-[0.65rem] uppercase tracking-wider text-white/50">Micro Lots</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">{posMetrics.microLots.toFixed(1)}</span>
                </div>
              </div>

              {posMetrics.isHighRisk && (
                <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[0.72rem] text-amber-300">
                  ⚠️ Institutional rule check: Risking over 2% per trade increases prop-firm daily drawdown breach risk.
                </p>
              )}
            </div>
          </div>

          {/* Calculator 2: Risk-to-Reward & Expectancy */}
          <div className="rounded-2xl border border-white/10 bg-[#121218] p-6 sm:p-7 space-y-6">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="badge-signal text-[0.65rem] font-bold uppercase tracking-wider py-0.5 px-2">
                  Tool 02
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  Risk-to-Reward & Expectancy
                </h3>
                <p className="mt-1 text-xs text-white/60">
                  Validate your trade geometry and long-term edge before execution.
                </p>
              </div>
              <span className="text-2xl" aria-hidden="true">⚖️</span>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-xl bg-black/50 p-1.5 border border-white/10">
              {['long', 'short'].map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => setDirection(dir)}
                  className={`rounded-lg py-2 text-xs font-bold uppercase tracking-wider transition ${
                    direction === dir
                      ? dir === 'long'
                        ? 'bg-emerald-500 text-black'
                        : 'bg-rose-500 text-white'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {dir === 'long' ? '▲ Long (Buy)' : '▼ Short (Sell)'}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label text-xs font-bold text-white/90" htmlFor="rr-entry">
                  Entry Price
                </label>
                <input
                  id="rr-entry"
                  type="number"
                  step="any"
                  className="field py-2 text-sm"
                  value={entryPrice}
                  onChange={(e) => setEntryPrice(e.target.value)}
                />
              </div>
              <div>
                <label className="label text-xs font-bold text-white/90" htmlFor="rr-sl">
                  Stop Loss
                </label>
                <input
                  id="rr-sl"
                  type="number"
                  step="any"
                  className="field py-2 text-sm"
                  value={slPrice}
                  onChange={(e) => setSlPrice(e.target.value)}
                />
              </div>
              <div>
                <label className="label text-xs font-bold text-white/90" htmlFor="rr-tp">
                  Take Profit
                </label>
                <input
                  id="rr-tp"
                  type="number"
                  step="any"
                  className="field py-2 text-sm"
                  value={tpPrice}
                  onChange={(e) => setTpPrice(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="rr-winrate" className="font-bold text-white/85">
                  Strategy Historical Win Rate
                </label>
                <span className="font-mono font-bold text-signal">{winRate}%</span>
              </div>
              <input
                id="rr-winrate"
                type="range"
                min="10"
                max="90"
                value={winRate}
                onChange={(e) => setWinRate(e.target.value)}
                className="w-full accent-signal cursor-pointer"
              />
            </div>

            <div className="rounded-xl border border-white/15 bg-black/50 p-5 space-y-4">
              {!rrMetrics.valid ? (
                <p className="text-xs text-rose-400">
                  Enter valid {direction === 'long' ? 'Take Profit > Entry > Stop Loss' : 'Stop Loss > Entry > Take Profit'} price levels.
                </p>
              ) : (
                <>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Risk : Reward Ratio
                    </span>
                    <span className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      1 : <span className="text-signal">{rrMetrics.rrRatio.toFixed(2)}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-3 text-center">
                    <div>
                      <span className="block text-[0.65rem] uppercase tracking-wider text-white/50">
                        Break-Even Win Rate
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-white">
                        {rrMetrics.breakEvenWinRate.toFixed(1)}%
                      </span>
                    </div>
                    <div>
                      <span className="block text-[0.65rem] uppercase tracking-wider text-white/50">
                        Expectancy Per Trade
                      </span>
                      <span
                        className={`mt-0.5 block text-sm font-bold ${
                          rrMetrics.expectancyR >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {rrMetrics.expectancyR >= 0 ? '+' : ''}
                        {rrMetrics.expectancyR.toFixed(2)}R
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Section>

      <FinalCta
        title="Master institutional risk management."
        body="Learn how to combine position sizing with high-probability order flow inside our live cohorts."
      />
    </>
  )
}

// ============================================================================
// 3. TEMPLATES & CHECKLISTS
// ============================================================================

const PRE_TRADE_ITEMS = [
  { id: 'htf', title: 'Higher Timeframe Narrative Aligned', detail: 'Daily / 4H bias, external liquidity draw, and market structure (BOS/CHoCH) verified.' },
  { id: 'poi', title: 'High-Probability POI Marked', detail: 'Entry situated at an unmitigated Order Block, Fair Value Gap (FVG), or Discount/Premium array.' },
  { id: 'news', title: 'Macro & News Calendar Checked', detail: 'Verified no red-folder high-impact event (CPI, NFP, FOMC) within 30 minutes of execution.' },
  { id: 'session', title: 'Killzone Window Active', detail: 'Trade falls inside London Open (08:00–11:00 UTC) or NY Overlap (13:00–16:00 UTC).' },
  { id: 'sizing', title: 'Position Size & Hard SL Set', detail: 'Risk capped at 0.5%–1.0% max equity with minimum 1:2 Risk-to-Reward ratio.' },
  { id: 'mindset', title: 'Emotional Discipline Confirmed', detail: 'No revenge trading, FOMO, or exceeding daily max loss limit.' },
]

const JOURNAL_TEMPLATE_CSV = `Date,Pair,Session,Direction,HTF_Bias,Setup_Type,Entry,Stop_Loss,Take_Profit,Risk_Pct,Result_R,Notes
2026-11-30,EURUSD,NY Open,Long,Bullish,4H FVG + 15m CHoCH,1.0850,1.0830,1.0910,1.0%,+3.0R,Clean liquidity sweep prior to entry`

export function TemplatesChecklists() {
  usePageTitle('Templates & Checklists')
  const [checked, setChecked] = useState({})
  const [copied, setCopied] = useState(false)

  const completedCount = PRE_TRADE_ITEMS.filter((item) => checked[item.id]).length
  const progressPct = Math.round((completedCount / PRE_TRADE_ITEMS.length) * 100)

  const toggleItem = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }))

  const copyJournalTemplate = () => {
    navigator.clipboard?.writeText(JOURNAL_TEMPLATE_CSV)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <>
      <SEO
        title="Trading Templates & Execution Checklists"
        description="Interactive pre-trade execution checklist, institutional trade journal CSV template, and prop firm drawdown ruleset."
        keywords="trading checklist, trade journal template, pre-trade routine, prop firm rules checklist"
      />
      <PageHeader
        title="Templates & Checklists."
        intro="Standardize your pre-session routine and eliminate impulsive entries with our institutional execution checklists and journaling templates."
      />
      <ToolkitTabs />

      <Section
        title="Pre-Trade Execution Protocol."
        intro="Tick every requirement before clicking buy or sell. Consistency begins with repeatable process."
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Pre-Trade Checklist */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#121218] p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  6-Point Pre-Trade Checklist
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  {completedCount} of {PRE_TRADE_ITEMS.length} criteria verified
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-signal">{progressPct}% Ready</span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setChecked({})}
                    className="text-xs text-white/50 hover:text-white underline"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-signal transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="space-y-3">
              {PRE_TRADE_ITEMS.map((item) => {
                const isDone = Boolean(checked[item.id])
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`w-full text-left flex items-start gap-3.5 rounded-xl border p-4 transition-all ${
                      isDone
                        ? 'border-signal/50 bg-signal/10'
                        : 'border-white/10 bg-black/40 hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border text-xs font-bold ${
                        isDone
                          ? 'border-signal bg-signal text-black'
                          : 'border-white/30 text-transparent'
                      }`}
                    >
                      ✓
                    </span>
                    <div>
                      <span className={`block text-sm font-bold ${isDone ? 'text-white' : 'text-white/90'}`}>
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs text-white/60 leading-relaxed">
                        {item.detail}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {progressPct === 100 && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-300">
                ✓ All institutional parameters confirmed. Cleared for execution.
              </div>
            )}
          </div>

          {/* Right Column: Journal Template & Prop Firm Rules */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#121218] p-6 space-y-4">
              <span className="badge-signal text-[0.65rem] font-bold uppercase tracking-wider py-0.5 px-2">
                Template
              </span>
              <h3 className="font-display text-xl font-extrabold text-white">
                Institutional Trade Journal (CSV)
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Copy our standardized journal header directly into Excel, Google Sheets, or Notion to track R-multiples, session edge, and setup performance.
              </p>
              <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/70 p-3 text-[0.68rem] font-mono text-white/80">
                {JOURNAL_TEMPLATE_CSV}
              </pre>
              <button
                type="button"
                onClick={copyJournalTemplate}
                className="btn-brand w-full py-2.5 text-xs font-bold uppercase tracking-wider text-ink"
              >
                {copied ? '✓ Copied CSV Template' : 'Copy CSV Header & Sample Row'}
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121218] p-6 space-y-3">
              <span className="badge-signal text-[0.65rem] font-bold uppercase tracking-wider py-0.5 px-2">
                Prop Firm Framework
              </span>
              <h3 className="font-display text-xl font-extrabold text-white">
                Funded Account Risk Guardrails
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75 pt-1">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Max Risk Per Trade</span>
                  <strong className="text-white">0.5% – 1.0%</strong>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Daily Loss Stop-Trading Limit</span>
                  <strong className="text-white">2.0% (2 Losses)</strong>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Max Open Correlated Trades</span>
                  <strong className="text-white">2 Positions Max</strong>
                </li>
                <li className="flex justify-between">
                  <span>Minimum Target R:R</span>
                  <strong className="text-signal">1 : 2.0 or higher</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}

// ============================================================================
// 4. MARKET SESSIONS & CALENDAR
// ============================================================================

const SESSIONS = [
  { name: 'Sydney', openUtc: 22, closeUtc: 7, pairFocus: 'AUD, NZD', color: 'bg-sky-400', note: 'Early Asia liquidity formation' },
  { name: 'Tokyo (Asia)', openUtc: 0, closeUtc: 9, pairFocus: 'JPY, AUD, Gold', color: 'bg-purple-400', note: 'Asian range & liquidity sweep setup' },
  { name: 'London', openUtc: 8, closeUtc: 17, pairFocus: 'EUR, GBP, XAU', color: 'bg-amber-400', note: 'Primary institutional volume & Judas swing' },
  { name: 'New York', openUtc: 13, closeUtc: 22, pairFocus: 'USD, NAS100, XAU', color: 'bg-emerald-400', note: 'Highest liquidity during London-NY overlap' },
]

const MACRO_EVENTS = [
  { event: 'US Non-Farm Payrolls (NFP)', cadence: 'First Friday of every month • 13:30 UTC', impact: 'High', assets: 'USD, Gold, US100' },
  { event: 'US CPI Inflation Release', cadence: 'Monthly (Mid-month) • 13:30 UTC', impact: 'High', assets: 'USD, Bonds, Indices' },
  { event: 'FOMC Rate Decision & Press Conf.', cadence: 'Every 6 weeks • 19:00 UTC', impact: 'Extreme', assets: 'All Global Markets' },
  { event: 'ECB & BoE Monetary Policy', cadence: 'Every 6 weeks • 12:00 / 13:15 UTC', impact: 'High', assets: 'EUR, GBP, DAX' },
]

function isSessionOpen(utcHour, openUtc, closeUtc) {
  if (openUtc < closeUtc) {
    return utcHour >= openUtc && utcHour < closeUtc
  }
  return utcHour >= openUtc || utcHour < closeUtc
}

export function MarketSessions() {
  usePageTitle('Market Sessions & Calendar')
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  const utcHour = now.getUTCHours() + now.getUTCMinutes() / 60
  const isOverlap = utcHour >= 13 && utcHour < 17

  const fmtTz = (tz) =>
    now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz })

  return (
    <>
      <SEO
        title="Global Market Sessions & Macro Calendar"
        description="Live Forex & Commodities trading session clock (Sydney, Tokyo, London, New York), Killzone overlap tracker, and high-impact macro event schedule."
        keywords="forex market sessions, london new york overlap, trading killzones, economic calendar guide"
      />
      <PageHeader
        title="Market Sessions & Calendar."
        intro="Liquidity follows institutional banking hours. Track active global sessions, high-volume overlaps, and recurring macro catalysts in real time."
      />
      <ToolkitTabs />

      <Section
        title="Live Global Session Clock."
        intro="All session windows below are synchronized in real time to UTC, UAE (GST), and India (IST)."
      >
        {/* Live Multi-Timezone Bar */}
        <div className="mb-8 grid gap-3 sm:grid-cols-4">
          {[
            ['UTC (Institutional)', fmtTz('UTC')],
            ['Dubai (GST)', fmtTz('Asia/Dubai')],
            ['Mumbai (IST)', fmtTz('Asia/Kolkata')],
            ['New York (ET)', fmtTz('America/New_York')],
          ].map(([label, time]) => (
            <div key={label} className="rounded-xl border border-white/10 bg-[#121218] px-4 py-3 flex items-center justify-between">
              <span className="text-xs text-white/60 font-medium">{label}</span>
              <span className="font-mono text-base font-extrabold text-signal">{time}</span>
            </div>
          ))}
        </div>

        {/* Overlap Banner */}
        <div
          className={`mb-8 rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 ${
            isOverlap
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-white/10 bg-[#121218] text-white/75'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className={`size-2.5 rounded-full ${isOverlap ? 'bg-emerald-400 animate-ping' : 'bg-white/30'}`} />
            <span className="text-xs sm:text-sm font-bold">
              {isOverlap
                ? 'LONDON + NEW YORK OVERLAP ACTIVE (13:00 – 17:00 UTC) — Peak Daily Institutional Liquidity'
                : 'London / New York Peak Overlap runs daily from 13:00 to 17:00 UTC (17:00–21:00 GST / 18:30–22:30 IST).'}
            </span>
          </div>
        </div>

        {/* Session Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SESSIONS.map((s) => {
            const open = isSessionOpen(utcHour, s.openUtc, s.closeUtc)
            return (
              <div
                key={s.name}
                className={`rounded-2xl border p-5 space-y-3 transition ${
                  open ? 'border-signal/40 bg-[#15151f]' : 'border-white/10 bg-[#121218]/70 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-extrabold text-white">{s.name}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider ${
                      open
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-white/5 text-white/40 border border-white/10'
                    }`}
                  >
                    {open ? '● Open' : 'Closed'}
                  </span>
                </div>
                <p className="font-mono text-xs text-signal">
                  {String(s.openUtc).padStart(2, '0')}:00 – {String(s.closeUtc).padStart(2, '0')}:00 UTC
                </p>
                <p className="text-xs text-white/70">Focus: <strong className="text-white">{s.pairFocus}</strong></p>
                <p className="text-[0.72rem] text-white/55 leading-relaxed">{s.note}</p>
              </div>
            )
          })}
        </div>

        {/* Recurring Macro Catalysts Table */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#121218] p-6 sm:p-7">
          <h3 className="font-display text-2xl font-extrabold text-white">
            High-Impact Macro Economic Schedule
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-white/60">
            Avoid opening fresh intraday positions 15–30 minutes before these tier-1 releases due to spread widening and slippage.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 text-[0.7rem] uppercase tracking-wider text-white/50">
                  <th className="pb-3 pr-4">Economic Event</th>
                  <th className="pb-3 pr-4">Schedule (UTC)</th>
                  <th className="pb-3 pr-4">Impact</th>
                  <th className="pb-3">Primary Markets Affected</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/85">
                {MACRO_EVENTS.map((row) => (
                  <tr key={row.event}>
                    <td className="py-3.5 pr-4 font-bold text-white">{row.event}</td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-white/70">{row.cadence}</td>
                    <td className="py-3.5 pr-4">
                      <span className="rounded-full bg-rose-500/15 border border-rose-500/30 px-2.5 py-0.5 text-[0.68rem] font-bold text-rose-300">
                        {row.impact}
                      </span>
                    </td>
                    <td className="py-3.5 text-xs text-white/70">{row.assets}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>
    </>
  )
}

// ============================================================================
// 5. INSTITUTIONAL GLOSSARY
// ============================================================================

const GLOSSARY_TERMS = [
  { term: 'BOS (Break of Structure)', cat: 'Market Structure', def: 'A confirmed candle close beyond a prior swing high (in an uptrend) or swing low (in a downtrend), signaling trend continuation.' },
  { term: 'CHoCH (Change of Character)', cat: 'Market Structure', def: 'The first structural break against the prevailing trend, indicating potential institutional shift in order flow.' },
  { term: 'FVG (Fair Value Gap)', cat: 'Liquidity & Order Flow', def: 'A three-candle price imbalance where wicks do not overlap, leaving an inefficiency that price frequently revisits to rebalance.' },
  { term: 'Order Block (OB)', cat: 'Liquidity & Order Flow', def: 'The final opposing institutional candle prior to an impulsive move that breaks market structure, often acting as a high-probability supply/demand zone.' },
  { term: 'BSL / SSL (Liquidity Pools)', cat: 'Liquidity & Order Flow', def: 'Buy-Side Liquidity (above equal highs/swing highs) and Sell-Side Liquidity (below equal lows/swing lows) where retail stop losses cluster.' },
  { term: 'Inducement (IDM)', cat: 'Liquidity & Order Flow', def: 'A minor structural high or low formed near a valid POI designed to trap premature retail entries before sweeping their stops.' },
  { term: 'Killzone', cat: 'Macro & Sessions', def: 'Specific high-volume 2–3 hour windows (London Open, NY Open) where algorithms inject liquidity and form daily highs/lows.' },
  { term: 'Premium & Discount', cat: 'Market Structure', def: 'Dividing a dealing range at 50% equilibrium: institutions prefer selling above 50% (Premium) and buying below 50% (Discount).' },
  { term: 'R-Multiple', cat: 'Risk & Prop Firms', def: 'Measuring trade outcomes as multiples of initial risk (1R). Risking $500 to make $1,500 yields a +3R return.' },
  { term: 'Drawdown (Static vs. Trailing)', cat: 'Risk & Prop Firms', def: 'Maximum permitted loss limit on a funded account. Static stays fixed from starting balance; trailing moves upward with peak equity.' },
  { term: 'Expectancy (EV)', cat: 'Risk & Prop Firms', def: 'The average amount (in R) a trader expects to win or lose per trade over a large sample: (Win% × Avg Win) - (Loss% × Avg Loss).' },
  { term: 'Slippage', cat: 'Risk & Prop Firms', def: 'The difference between expected execution price and actual fill price, commonly occurring during high-impact macro news releases.' },
  { term: 'COT Report', cat: 'Macro & Sessions', def: 'Commitment of Traders weekly report published by the CFTC showing net long/short positioning of commercial hedgers and large speculators.' },
  { term: 'Liquidity Sweep', cat: 'Liquidity & Order Flow', def: 'A rapid wick spike past an obvious high or low to trigger resting stop orders, followed by an immediate reversal.' },
]

export function InstitutionalGlossary() {
  usePageTitle('Institutional Glossary')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const categories = ['All', 'Market Structure', 'Liquidity & Order Flow', 'Risk & Prop Firms', 'Macro & Sessions']

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GLOSSARY_TERMS.filter((item) => {
      const matchCat = category === 'All' || item.cat === category
      const matchSearch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.def.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [query, category])

  return (
    <>
      <SEO
        title="Institutional Trading Glossary"
        description="Searchable dictionary of Smart Money Concepts (SMC), Order Flow, Liquidity Pools, Market Structure, and Prop Firm Risk terminology."
        keywords="trading glossary, smart money concepts terms, FVG meaning, BOS CHoCH definition, forex terminology"
      />
      <PageHeader
        title="Institutional Glossary."
        intro="Master the precise vocabulary of market structure, institutional order flow, liquidity mechanics, and risk management."
      />
      <ToolkitTabs />

      <Section
        title="Terminology Reference."
        intro="Filter by category or search any institutional trading term below."
      >
        {/* Search + Category Pills */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term (e.g. FVG, Liquidity, Drawdown)..."
            className="field max-w-md py-2.5 text-sm"
          />
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  category === cat
                    ? 'bg-signal text-black'
                    : 'border border-white/15 bg-white/5 text-white/75 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#121218] p-10 text-center text-sm text-white/60">
            No glossary terms matched "{query}".
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div
                key={item.term}
                className="rounded-2xl border border-white/10 bg-[#121218] p-5 sm:p-6 space-y-2.5 hover:border-signal/35 transition"
              >
                <span className="inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-signal">
                  {item.cat}
                </span>
                <h3 className="font-display text-xl font-extrabold text-white">{item.term}</h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">{item.def}</p>
              </div>
            ))}
          </div>
        )}
      </Section>

      <FinalCta
        title="Ready to apply these concepts on live charts?"
        body="Explore our structured cohorts in Forex, Crypto, Equities, Indices, and Commodities."
      />
    </>
  )
}
