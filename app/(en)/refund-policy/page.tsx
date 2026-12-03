import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { hreflangAlternates } from '@/lib/i18n/clusters'

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'How Giggal.ai refunds work for pay-as-you-go credits and subscriptions, free trial credits, service quality issues, chargebacks and how to request a refund.',
  alternates: {
    canonical: '/refund-policy',
    languages: hreflangAlternates('refund'),
  },
  // Own Open Graph block: without it the page inherits the layout's, whose
  // og:url is the homepage (Ahrefs: "Open Graph URL not matching canonical").
  openGraph: {
    siteName: 'Giggal.ai',
    title: 'Refund Policy',
    description: 'How Giggal.ai refunds work for pay-as-you-go credits and subscriptions, free trial credits, service quality issues, chargebacks and how to request a refund.',
    url: 'https://giggal.ai/refund-policy',
    type: 'website',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: 'Giggal.ai email verification' }],
  },
}

export default function RefundPolicyPage() {
  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-hidden text-slate-800 antialiased">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-[600px] right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/[0.06] blur-[100px] -z-10 pointer-events-none" />

      <Navbar />

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-28 md:pt-32 pb-12 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.05] text-slate-900">
          Refund{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 bg-clip-text text-transparent">Policy</span>
        </h1>
        <p className="text-sm md:text-base text-slate-500 font-semibold">
          Last Updated: December 2, 2026
        </p>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 md:p-10 card-vivid-shadow [&_strong]:font-bold [&_strong]:text-slate-900">

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 first:mt-0 scroll-mt-28">1. Overview</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            At Giggal.ai, we strive to provide exceptional email verification services. This Refund Policy outlines the circumstances under which refunds may be issued for our credit-based service.
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            We provide digital email verification services only and do not sell or ship physical goods.
          </p>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">2. How Our Credit System Works</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Giggal.ai operates on a credit-based system for email verification:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li><strong>1 Credit = 1 Email Validation:</strong> Each email address verification consumes 1 credit from your account</li>
            <li><strong>Pay-As-You-Go:</strong> Purchase credits in bulk at any time (packages from 3,000 to 1,000,000 credits)</li>
            <li><strong>Recurring Credits:</strong> Subscribe to monthly credit packages with a 25% discount, or yearly credit packages with a 40% discount</li>
            <li><strong>No Expiration:</strong> Credits never expire and remain in your account until used</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">3. Free Trial Credits</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            New users receive <strong>1,000 free trial credits</strong> to test our email verification service. Please note:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>Trial credits are provided free of charge with no payment required</li>
            <li>Trial credits are <strong>non-refundable</strong> as they are complimentary</li>
            <li>Trial credits follow the same validation rules as paid credits</li>
            <li>Trial credits can be used to verify 1,000 email addresses</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">4. Credit Purchase Refund Policy</h2>

          <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-6 mb-3">4.1 Pay-As-You-Go Credits (One-Time Purchase)</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Credits purchased through pay-as-you-go packages are generally <strong>non-refundable</strong> once the purchase is complete because:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>Credits are instantly added to your account and available for immediate use</li>
            <li>Credits do not expire and retain their value indefinitely</li>
            <li>You have the flexibility to use them at any time</li>
          </ul>

          <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-6 mb-3">4.2 Recurring Credit Subscriptions</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            For recurring monthly and yearly credit subscriptions:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>Credits are billed and added to your account each month, or all 12 months at once on a yearly plan</li>
            <li>You may cancel your subscription at any time before the next billing cycle</li>
            <li>Credits already added to your account are non-refundable</li>
            <li>Cancellation takes effect at the end of your current billing period</li>
            <li>Unused credits from previous months remain in your account after cancellation</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">5. Exceptional Circumstances and Support</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            While our standard policy is that credits are non-refundable, we understand that unusual situations may occur. In cases of:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>Technical errors resulting in incorrect credit deduction</li>
            <li>Service failures preventing email validation</li>
            <li>Duplicate charges or billing errors</li>
            <li>Unusual account activity or suspected fraud</li>
            <li>Any other exceptional circumstances</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            Please contact our support team immediately at <strong>info@giggal.ai</strong>. We will thoroughly review your case and may issue refunds or credit adjustments on a case-by-case basis at our discretion.
          </p>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">6. Service Quality Issues</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            If you experience technical issues or service disruptions that prevent email verification:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>Credits will not be deducted for failed validations due to our system errors</li>
            <li>Report any validation issues immediately to our support team</li>
            <li>We may add compensatory credits to your account for service disruptions</li>
            <li>Extended outages may qualify for partial refunds at our discretion</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">7. Account Termination and Violations</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            If your account is terminated due to violation of our Terms of Service or Acceptable Use Policy:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>No refunds will be issued for unused credits</li>
            <li>Access to your account and remaining credits will be permanently revoked</li>
            <li>Recurring subscriptions will be immediately cancelled</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">8. How to Request a Refund or Report Issues</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            To request a refund or report unusual activity, please contact our support team:
          </p>
          <div className="bg-indigo-50/50 border-2 border-dashed border-indigo-200 rounded-2xl p-6 mb-4 space-y-2">
            <p className="text-slate-600"><strong>Email:</strong> info@giggal.ai</p>
            <p className="text-slate-600"><strong>Subject:</strong> Refund Request / Issue Report</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            Please include the following information in your request:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>Your account email address</li>
            <li>Transaction ID or order number</li>
            <li>Detailed description of the issue or unusual activity</li>
            <li>Date and time of the incident (if applicable)</li>
            <li>Screenshots or evidence supporting your claim (if applicable)</li>
            <li>Number of credits affected</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">9. Refund Processing Timeline</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            If your refund request is approved:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>We will review your case within 2-3 business days</li>
            <li>You will receive a response via email regarding the decision</li>
            <li>Approved refunds will be processed within 5-10 business days</li>
            <li>Refunds will be issued to the original payment method via our payment processor</li>
            <li>It may take an additional 5-7 business days for the refund to appear in your account, depending on your payment provider</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">10. Chargebacks</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            If you file a chargeback or payment dispute with your bank or payment provider without first contacting us to resolve the issue:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>We reserve the right to permanently terminate your account</li>
            <li>You will be banned from future use of our services</li>
            <li>All remaining credits will be forfeited</li>
            <li>We will provide evidence to the payment processor defending the charge</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            We strongly encourage you to contact our support team first. We're committed to resolving issues fairly and promptly.
          </p>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">11. Credit Transfers and Account Sharing</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Credits are non-transferable between accounts. Refunds will not be issued for:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-1.5 text-slate-600 leading-relaxed marker:text-indigo-400">
            <li>Credits purchased on the wrong account</li>
            <li>Requests to transfer credits to a different account</li>
            <li>Account sharing violations</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">12. Changes to This Policy</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We reserve the right to modify this Refund Policy at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services after any changes constitutes acceptance of the new policy.
          </p>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mt-10 mb-4 scroll-mt-28">13. Contact Information</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            If you have any questions about this Refund Policy or need assistance, please contact us:
          </p>
          <div className="bg-indigo-50/50 border-2 border-dashed border-indigo-200 rounded-2xl p-6 mb-4 space-y-2">
            <p className="text-slate-600"><strong>Email:</strong> info@giggal.ai</p>
            <p className="text-slate-600"><strong>Website:</strong> https://giggal.ai</p>
          </div>
          <p className="text-slate-600 leading-relaxed mb-4">
            Our support team is committed to addressing your concerns and finding fair solutions. We typically respond to all inquiries within 24-48 hours.
          </p>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <p className="text-sm text-slate-500 leading-relaxed">
              This Refund Policy is part of our Terms of Service. By using Giggal.ai's services, you acknowledge that you have read and understood this policy.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  )
}
