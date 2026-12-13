import SEO from '../components/SEO'
import { PageHeader, usePageTitle } from '../components/sections'
import { Section } from '../components/ui'
import { site } from '../config/site'

export default function Privacy() {
  usePageTitle('Privacy Policy (UAE PDPL & India DPDP Act)')

  return (
    <>
      <SEO
        title="Privacy Policy — UAE PDPL & India DPDP Act"
        description="How Theorem LLC (SHAMS, UAE) and Theorem Academy (India) collect, protect, and process personal data under UAE Federal Decree-Law No. 45 of 2021 (UAE PDPL) and India's DPDP Act, 2023."
        keywords="theorem academy privacy policy, uae pdpl privacy policy, india dpdp act 2023, theorem llc shams"
      />
      <PageHeader
        back={{ to: '/', label: 'Home' }}
        title="Privacy Policy (UAE PDPL & India DPDP Act)"
        intro="How Theorem LLC and Theorem Academy collect, manage, and protect your personal data in compliance with UAE Federal Decree-Law No. 45 of 2021 (UAE PDPL) and India's Digital Personal Data Protection Act, 2023 (DPDP Act)."
      />

      <Section tight className="bg-[#08080a] text-white">
        <div className="max-w-4xl mx-auto space-y-10 text-xs sm:text-sm text-white/80 leading-relaxed">
          {/* Dual Jurisdiction Compliance Badge */}
          <div className="p-4 sm:p-5 rounded-2xl bg-signal/10 border border-signal/30 text-white space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">🛡️</span>
              <h2 className="font-display text-sm sm:text-base font-bold text-signal">
                Dual Regulatory Compliance: UAE PDPL & India DPDP Act 2023
              </h2>
            </div>
            <p className="text-xs text-white/75">
              <strong>Theorem LLC</strong> (Sharjah Media City - SHAMS, UAE) and <strong>Theorem Academy</strong> (India) respect your privacy and process personal data in strict accordance with <strong>UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (UAE PDPL)</strong> and <strong>India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>.
            </p>
          </div>

          {/* Section 1: Data Controller / Fiduciary Identity */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              1. Identity & Contact of the Data Controller / Fiduciary
            </h3>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5 text-xs">
              <p><strong className="text-white">UAE Legal Entity:</strong> Theorem LLC — Sharjah Media City (SHAMS), Sharjah, United Arab Emirates</p>
              <p><strong className="text-white">India Training Facility:</strong> 3rd Floor, Ambika Niwas, behind Tungareshwar Sweets, Gurunanak nagar, Vishal Nagar, Vasai West, Vasai-Virar, Maharashtra 401202, India</p>
              <p><strong className="text-white">Data Protection Officer (UAE PDPL):</strong> <a href="mailto:support@theoremacademy.com" className="text-signal underline">support@theoremacademy.com</a></p>
              <p><strong className="text-white">Grievance Officer (India DPDP Act):</strong> <a href="mailto:privacy@theoremacademy.com" className="text-signal underline">privacy@theoremacademy.com</a></p>
              <p><strong className="text-white">Official Communications:</strong> <a href={`mailto:${site.email}`} className="text-signal underline">{site.email}</a></p>
            </div>
          </section>

          {/* Section 2: Information We Collect */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              2. Information We Collect
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-white">Identity & Contact Data:</strong> Full name, email address, phone/WhatsApp number, and country of residence submitted when downloading Knowledge Toolkit resources, booking consultations, or enrolling in courses.
              </li>
              <li>
                <strong className="text-white">Billing & Transaction Data:</strong> Payment confirmation records, billing address, and currency (AED / USD / INR). Full card details are encrypted and processed directly by our PCI-DSS compliant payment gateway partners (Stripe UAE, Telr, Network International, or authorized Indian gateways) and are never stored on Theorem LLC servers.
              </li>
              <li>
                <strong className="text-white">Government ID for Indian KYC:</strong> Aadhaar number or Permanent Account Number (PAN) along with identity document uploads, collected strictly for regulatory verification for students residing in India.
              </li>
              <li>
                <strong className="text-white">Academic & Learning Records:</strong> Enrolled courses, quiz results, module completion progress, assignment journals, and Certificates of Course Completion.
              </li>
              <li>
                <strong className="text-white">Technical & Cookie Data:</strong> IP address, browser type, device identifiers, and site usage analytics collected via cookies to optimize website speed and course delivery.
              </li>
            </ul>
          </section>

          {/* Section 3: How We Use Your Information */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              3. How We Use Your Information & Legal Basis
            </h3>
            <p>
              We process your data based on your explicit, informed consent and contractual necessity to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Deliver free e-books, calculators, templates, and paid LMS course access.</li>
              <li>Send cohort schedules, receipts, 1-on-1 assignment reviews, and support communications via email or WhatsApp.</li>
              <li>Issue official Certificates of Course Completion.</li>
              <li>Improve our educational curriculum and platform performance.</li>
              <li>Comply with UAE and Indian tax, accounting, KYC, and regulatory obligations.</li>
            </ul>
          </section>

          {/* Section 4: WhatsApp & Marketing Communications */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              4. WhatsApp & Marketing Communications
            </h3>
            <p>
              By submitting your WhatsApp number or email address on our forms, you consent to receiving requested resources and academy updates. You may opt out of marketing messages at any time by clicking <strong>&ldquo;Unsubscribe&rdquo;</strong> in any email or replying <strong>&ldquo;STOP&rdquo;</strong> on WhatsApp.
            </p>
          </section>

          {/* Section 5: Data Sharing & Cross-Border Transfers */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              5. Data Sharing, Cross-Border Transfers & Cookies
            </h3>
            <p>
              Theorem LLC never sells or rents your personal data. We share data strictly with trusted service providers (cloud hosting, Supabase database/authentication, LMS providers, email/WhatsApp CRM tools, and UAE/Indian payment gateways) bound by confidentiality and data-protection safeguards.
            </p>
            <p>
              Our website uses essential functional cookies and analytics cookies to measure traffic performance. You may manage or disable non-essential cookies through your browser settings.
            </p>
          </section>

          {/* Section 6: Rights for UAE Residents (UAE PDPL) */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              6. Your Rights Under UAE PDPL (UAE Residents)
            </h3>
            <p>
              Under <strong>UAE Federal Decree-Law No. 45 of 2021 (UAE PDPL)</strong>, UAE residents have the right to:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right to Access & Portability</h4>
                <p className="text-white/70 text-xs">Request access to your personal data held by Theorem LLC and receive a structured copy.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right to Rectification</h4>
                <p className="text-white/70 text-xs">Request correction or updating of any inaccurate or incomplete personal information.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right to Erasure & Restriction</h4>
                <p className="text-white/70 text-xs">Request deletion or restriction of processing of your personal data where legally permitted.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right to Withdraw Consent</h4>
                <p className="text-white/70 text-xs">Withdraw consent at any time by contacting our Data Protection Officer at <a href="mailto:support@theoremacademy.com" className="text-signal underline">support@theoremacademy.com</a>.</p>
              </div>
            </div>
          </section>

          {/* Section 7: Rights for Indian Residents (DPDP Act 2023) */}
          <section className="space-y-3 border-b border-white/10 pb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              7. Your Rights Under India DPDP Act 2023 (Indian Residents)
            </h3>
            <p>
              Under Sections 11–14 of the <strong>Digital Personal Data Protection Act, 2023</strong>, Indian residents are entitled to:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right to Access</h4>
                <p className="text-white/70 text-xs">Obtain a summary of personal data held about you and processing activities undertaken.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right to Correction & Updating</h4>
                <p className="text-white/70 text-xs">Request correction, completion, or updating of any inaccurate or outdated personal data.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right to Erasure</h4>
                <p className="text-white/70 text-xs">Request deletion of personal data when the educational purpose is no longer served.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1">Right of Grievance Redressal</h4>
                <p className="text-white/70 text-xs">Register a grievance with our Grievance Officer, or appeal to the Data Protection Board of India.</p>
              </div>
            </div>
          </section>

          {/* Section 8: Data Security & Contact */}
          <section className="space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              8. Data Security & DPO / Grievance Contact
            </h3>
            <p>
              All web traffic and API calls are encrypted using TLS 1.3 / HTTPS, passwords are salted and hashed via bcrypt, and Indian KYC documents are stored in restricted-access cloud buckets.
            </p>
            <div className="card-rich p-5 rounded-2xl border border-white/15 space-y-1.5 text-xs sm:text-sm">
              <p><strong className="text-white">UAE Data Protection Officer:</strong> <a href="mailto:support@theoremacademy.com" className="text-signal underline font-bold">support@theoremacademy.com</a> (Theorem LLC, SHAMS, Sharjah, UAE)</p>
              <p><strong className="text-white">India Grievance Officer:</strong> <a href="mailto:privacy@theoremacademy.com" className="text-signal underline font-bold">privacy@theoremacademy.com</a> (Vasai West, Mumbai, India)</p>
              <p><strong className="text-white">Response Timetable:</strong> All requests and grievances are acknowledged within 48 hours and resolved within 7 business days.</p>
            </div>
            <p className="text-xs text-white/50 pt-2">
              Effective Date: November 2026. Reviewed regularly for continuous alignment with UAE PDPL and India DPDP Act 2023.
            </p>
          </section>
        </div>
      </Section>
    </>
  )
}
