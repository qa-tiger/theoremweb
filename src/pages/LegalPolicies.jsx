import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { PageHeader, usePageTitle } from '../components/sections'
import { Section } from '../components/ui'

export function RefundPolicy() {
  usePageTitle('Refund & Cancellation Policy')

  return (
    <>
      <SEO
        title="Refund & Cancellation Policy"
        description="Refund, cancellation, and cohort deferral terms for Theorem LLC (Sharjah Media City - SHAMS, UAE) and Theorem Academy India."
        keywords="theorem academy refund policy, cancellation policy, cohort deferral, uae payment gateway compliance"
      />
      <PageHeader
        back={{ to: '/', label: 'Home' }}
        title="Refund & Cancellation Policy"
        intro="Standardized for UAE Payment Gateway compliance (Stripe UAE, Telr, Network International) and Indian student enrollments."
      />

      <Section tight className="bg-[#08080a] text-white">
        <div className="max-w-4xl mx-auto space-y-8 text-xs sm:text-sm text-white/80 leading-relaxed">
          <div className="p-4 sm:p-5 rounded-2xl bg-signal/10 border border-signal/30 text-white space-y-2">
            <h2 className="font-display text-sm sm:text-base font-bold text-signal">
              Transparent Enrollment & Refund Terms (UAE & India)
            </h2>
            <p className="text-xs text-white/75">
              This policy applies to all digital publications, self-paced programs, and live mentorship cohorts operated by <strong>Theorem LLC (Sharjah Media City - SHAMS, Sharjah, UAE)</strong> and <strong>Theorem Academy (India)</strong>.
            </p>
          </div>

          <section className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              1. Free Resources
            </h3>
            <p>
              All free e-books, templates, calculators, and online tools in the Knowledge Toolkit are provided at zero cost and carry no monetary refund obligations.
            </p>
          </section>

          <section className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              2. Self-Paced Digital Courses & E-Books
            </h3>
            <p>
              Due to the immediate digital access granted upon purchase, self-paced recorded courses and downloadable digital products are <strong>non-refundable</strong> once course materials have been accessed or more than 10% of the curriculum has been viewed. If you have not accessed the learning portal, you may request a full refund within <strong>7 calendar days</strong> of purchase.
            </p>
          </section>

          <section className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              3. Live Online & In-Person Mentorship Cohorts
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-white">More than 7 days before cohort start date:</strong> 100% full refund (minus any non-refundable payment gateway processing fees, if applicable).
              </li>
              <li>
                <strong className="text-white">Within 7 days of cohort start date (prior to Session 1):</strong> 50% refund, or a free one-time transfer to the next scheduled cohort.
              </li>
              <li>
                <strong className="text-white">After Session 1 has commenced:</strong> No refunds are issued once live instruction has begun, though students may request a deferral to a future cohort in cases of documented medical or personal emergencies.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              4. How to Request a Refund
            </h3>
            <p>
              Email your order number and registered email address to{' '}
              <a href="mailto:support@theoremacademy.com" className="text-signal underline font-semibold">
                support@theoremacademy.com
              </a>
              . Approved refunds are processed within <strong>7 to 14 business days</strong> back to the original payment method used at checkout (AED, USD, or INR).
            </p>
            <p className="text-xs text-white/50 pt-2">
              Effective Date: November 2026 • See also our{' '}
              <Link to="/terms" className="text-signal underline">Terms & Conditions</Link> and{' '}
              <Link to="/risk-disclaimer" className="text-signal underline">Risk Disclaimer</Link>.
            </p>
          </section>
        </div>
      </Section>
    </>
  )
}

export function RiskDisclaimer() {
  usePageTitle('Educational & Trading Risk Disclaimer')

  return (
    <>
      <SEO
        title="Educational & Trading Risk Disclaimer"
        description="Regulatory risk disclosure and educational-only disclaimer for Theorem LLC (SHAMS, UAE) and Theorem Academy (India)."
        keywords="trading risk disclaimer, non advisory financial education, SCA DFSA FSRA disclaimer, theorem academy"
      />
      <PageHeader
        back={{ to: '/', label: 'Home' }}
        title="Educational & Trading Risk Disclaimer"
        intro="Important regulatory disclosures regarding financial market education, leveraged derivatives, and non-advisory status across UAE and India."
      />

      <Section tight className="bg-[#08080a] text-white">
        <div className="max-w-4xl mx-auto space-y-8 text-xs sm:text-sm text-white/80 leading-relaxed">
          <div className="p-4 sm:p-5 rounded-2xl bg-signal/10 border border-signal/30 text-white space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">⚠️</span>
              <h2 className="font-display text-sm sm:text-base font-bold text-signal">
                Strict Educational Purpose & Non-Regulated Advisory Notice
              </h2>
            </div>
            <p className="text-xs text-white/75 leading-relaxed">
              Theorem Academy (theoremacademy.com) is an educational platform operated by <strong>Theorem LLC</strong> (Sharjah Media City - SHAMS, UAE) alongside its training operations in India. Theorem LLC is not a licensed financial advisor, broker-dealer, or portfolio manager regulated by the <strong>UAE Securities and Commodities Authority (SCA)</strong>, <strong>DFSA</strong>, <strong>FSRA</strong>, or <strong>SEBI</strong>.
            </p>
          </div>

          <section className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              1. No Investment Advice or Fiduciary Duty
            </h3>
            <p>
              Theorem LLC and Theorem Academy operate strictly as an educational publisher and training provider. Nothing contained on theoremacademy.com, in our Knowledge Toolkit, during live webinars, or inside student community channels constitutes an offer, solicitation, or recommendation to buy, sell, or hold any financial instrument, security, currency pair, commodity, or digital asset.
            </p>
          </section>

          <section className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              2. High Risk of Leveraged & Derivative Trading
            </h3>
            <p>
              Trading leveraged products—including Foreign Exchange (Forex), Contracts for Difference (CFDs), Futures, Indices, Commodities, and Cryptocurrencies—carries a high degree of risk and can result in the loss of all invested capital. You should only trade with capital you can afford to lose.
            </p>
          </section>

          <section className="space-y-3 border-b border-white/10 pb-6">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              3. Hypothetical & Illustrative Examples
            </h3>
            <p>
              Any chart setups, backtested models, case studies, or simulated performance figures presented by Theorem Academy instructors are for instructional demonstration only. Hypothetical performance results have inherent limitations and do not represent actual trading profits or guarantee future results.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              4. Independent Due Diligence
            </h3>
            <p>
              Students and visitors are solely responsible for their own trading decisions, broker selection, regulatory compliance in their country of residence (UAE, India, or otherwise), and tax obligations. Always consult a licensed financial advisor before making investment decisions.
            </p>
            <p className="text-xs text-white/50 pt-2">
              Effective Date: November 2026 • Questions? Contact{' '}
              <a href="mailto:support@theoremacademy.com" className="text-signal underline">
                support@theoremacademy.com
              </a>
              .
            </p>
          </section>
        </div>
      </Section>
    </>
  )
}
