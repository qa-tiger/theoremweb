import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { PageHeader, usePageTitle } from '../components/sections'
import { Section } from '../components/ui'
import { site } from '../config/site'

export default function Terms() {
  usePageTitle('Terms & Conditions')

  return (
    <>
      <SEO
        title="Terms & Conditions | Theorem Academy (UAE & India)"
        description="Terms & Conditions and User Agreement governing Theorem LLC (Sharjah Media City - SHAMS, UAE) and Theorem Academy (India)."
        keywords="theorem academy terms and conditions, theorem llc shams terms, uae india financial education terms"
      />
      <PageHeader
        back={{ to: '/', label: 'Home' }}
        title="Terms & Conditions"
        intro="The terms, student obligations, and educational policies governing your use of Theorem Academy across the United Arab Emirates and India."
      />

      <Section tight className="bg-[#08080a] text-white">
        <div className="max-w-4xl mx-auto space-y-10 text-xs sm:text-sm text-white/80 leading-relaxed">
          {/* Regulatory & Educational Nature Notice */}
          <div className="p-4 sm:p-5 rounded-2xl bg-signal/10 border border-signal/30 text-white space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">⚠️</span>
              <h2 className="font-display text-sm sm:text-base font-bold text-signal">
                Educational Program Disclaimer (UAE & India)
              </h2>
            </div>
            <p className="text-xs text-white/75 leading-relaxed">
              Theorem Academy (theoremacademy.com) is an educational platform operated by <strong>Theorem LLC</strong> (Sharjah Media City - SHAMS, Sharjah, UAE) alongside its training operations in Vasai West, Mumbai, India. We provide financial market education only and are not a licensed financial advisor, broker-dealer, or portfolio manager regulated by the UAE SCA, DFSA, FSRA, or SEBI. Trading carries substantial risk of loss.
            </p>
          </div>

          {/* Section 1: Acceptance of Terms */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              1. Acceptance of Terms
            </h3>
            <p>
              By accessing theoremacademy.com, downloading materials from our Knowledge Toolkit, registering an account, or enrolling in any online course or live mentorship cohort, you agree to be bound by these Terms & Conditions, our{' '}
              <Link to="/privacy" className="text-signal underline hover:text-white">
                Privacy Policy (UAE PDPL & India DPDP Act)
              </Link>
              , our{' '}
              <Link to="/refund-policy" className="text-signal underline hover:text-white">
                Refund & Cancellation Policy
              </Link>
              , and the applicable laws of the United Arab Emirates and India.
            </p>
          </section>

          {/* Section 2: Scope of Services (Education Only) */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              2. Scope of Services (Education Only)
            </h3>
            <p>
              Theorem LLC provides online and in-person financial market education, digital publications, analytical tools, and training programs covering Forex, Cryptocurrencies, Equities, Indices, and Commodities. We do not accept client funds for trading, manage investment accounts, execute trades on behalf of users, or provide personalized investment recommendations or trade signals.
            </p>
          </section>

          {/* Section 3: Eligibility */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              3. Eligibility
            </h3>
            <p>
              You must be at least <strong>18 years old</strong> and legally capable of entering into binding contracts under UAE or Indian law to purchase or enroll in paid programs.
            </p>
          </section>

          {/* Section 4: Intellectual Property */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              4. Intellectual Property
            </h3>
            <p>
              All video lessons, e-books, spreadsheets, calculators, trademarks, and brand assets on theoremacademy.com and learn.theoremacademy.com are the exclusive property of Theorem LLC. Sharing login credentials, recording live Zoom cohorts, or redistributing paid course content without written permission is strictly prohibited and will result in immediate account termination without refund.
            </p>
          </section>

          {/* Section 5: Pricing & Payments */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              5. Pricing & Payments
            </h3>
            <p>
              All fees are listed in United Arab Emirates Dirhams (AED), US Dollars (USD), or Indian Rupees (INR) as displayed at checkout. Payments are processed securely through authorized UAE and Indian payment gateways. You agree to provide accurate billing details and authorize the applicable charge upon checkout. All refunds are governed by our{' '}
              <Link to="/refund-policy" className="text-signal underline hover:text-white">
                Refund & Cancellation Policy
              </Link>
              .
            </p>
          </section>

          {/* Section 6: Verification & Indian KYC + Certificate */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              6. Indian Student KYC & Course Completion Certificates
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-white">India KYC Compliance:</strong> In accordance with institutional guidelines in India, students residing in India may be required to provide valid identity verification (Aadhaar or PAN) prior to program commencement, processed in adherence to India&apos;s DPDP Act 2023.
              </li>
              <li>
                <strong className="text-white">Certificate of Course Completion:</strong> Upon completing all modules, passing module quizzes, and submitting required assignment journals, students receive a vocational Certificate of Course Completion (not an academic university degree).
              </li>
            </ul>
          </section>

          {/* Section 7: Limitation of Liability */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              7. Limitation of Liability
            </h3>
            <p>
              To the maximum extent permitted under UAE and Indian law, Theorem LLC, Theorem Academy, its founders, instructors, and affiliates shall not be liable for any direct, indirect, incidental, or consequential financial losses arising from your trading decisions or reliance on educational materials provided through our platform.
            </p>
          </section>

          {/* Section 8: Governing Law & Jurisdiction */}
          <section className="space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              8. Governing Law & Jurisdiction (UAE & India)
            </h3>
            <p>
              These Terms & Conditions are governed by the laws applicable to each operating entity:
            </p>
            <div className="card-rich p-4 rounded-xl border border-white/10 space-y-1.5 text-xs">
              <p><strong className="text-white">UAE Operations (Theorem LLC - SHAMS):</strong> Governed by the laws of the Emirate of Sharjah and the federal laws of the United Arab Emirates, subject to the exclusive jurisdiction of the courts of Sharjah, UAE.</p>
              <p><strong className="text-white">India Operations:</strong> Governed by the laws of India, subject to the jurisdiction of the courts of Vasai-Virar / Thane / Mumbai, Maharashtra, India.</p>
              <p><strong className="text-white">Support & Legal Notices:</strong> <a href="mailto:support@theoremacademy.com" className="text-signal underline">support@theoremacademy.com</a> | <a href={`mailto:${site.email}`} className="text-signal underline">{site.email}</a></p>
            </div>
            <p className="text-xs text-white/50 pt-2">
              Effective Date: November 2026. Theorem LLC reserves the right to modify this agreement with notice posted on our website.
            </p>
          </section>
        </div>
      </Section>
    </>
  )
}
