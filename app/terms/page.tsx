import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'

// The root layout applies `template: "%s | Soft Play Near Me"`, so `title` must
// NOT repeat the suffix. Social cards bypass the template, so they keep it.
const TITLE = 'Terms of Use'
const SOCIAL_TITLE = 'Terms of Use | Soft Play Near Me'
const DESCRIPTION =
  'Terms for using Soft Play Near Me: how listings work, what venue owners agree to, and how Premium subscriptions, billing and cancellation work.'
const URL = 'https://www.softplaynearme.co.uk/terms'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: SOCIAL_TITLE, description: DESCRIPTION, url: URL, type: 'website', siteName: 'Soft Play Near Me', images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', title: SOCIAL_TITLE, description: DESCRIPTION, images: ['/opengraph-image'] },
}

const H2 = 'text-xl font-semibold text-slate-900 mt-8'
const EMAIL = <a href="mailto:info@softplaynearme.co.uk" className="text-purple-600 hover:underline">info@softplaynearme.co.uk</a>

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Breadcrumbs items={[{ label: 'Terms of Use' }]} />

      <main id="main-content" className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Terms of Use</h1>

        <div className="prose prose-slate max-w-none space-y-6 text-slate-600">
          <p className="text-sm text-slate-500">Last updated: 4 December 2026</p>

          <h2 className={H2}>About these terms</h2>
          <p>
            These terms apply to anyone using softplaynearme.co.uk (&quot;the site&quot;, &quot;we&quot;, &quot;us&quot;). Sections 4 to 6 also apply to venue owners who claim a listing or buy a paid plan. By using the site you agree to them. How we handle personal data is covered separately in our{' '}
            <Link href="/privacy" className="text-purple-600 hover:underline">privacy policy</Link>.
          </p>

          <h2 className={H2}>1. Using the directory</h2>
          <p>
            Soft Play Near Me is a free directory of soft play centres and indoor play venues in the UK. Parents and carers don&apos;t need an account to use it.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>We build listings from venues&apos; own websites, their owners, Google and our own checks. <Link href="/about" className="text-purple-600 hover:underline">How our listings work</Link> explains what each source means.</li>
            <li>Opening hours, prices, age limits and facilities change. Always check with the venue before you travel or book. Where we don&apos;t mention a facility, we don&apos;t know either way.</li>
            <li>Ratings marked &quot;on Google&quot; come from Google and are shown as they were when we last checked.</li>
            <li>We are not the venue. Bookings, payments to venues, safety and the service you receive are between you and the venue.</li>
          </ul>

          <h2 className={H2}>2. Reviews and corrections</h2>
          <p>
            If you review a venue, the review must be your own honest experience of a visit. Don&apos;t post reviews of your own venue or a competitor, and don&apos;t post anything abusive, discriminatory or unlawful, or anything that names children. We check reviews before publishing them and may decline or remove any review. Corrections are welcome through the &quot;Report an issue&quot; link on each venue page or our{' '}
            <Link href="/contact" className="text-purple-600 hover:underline">contact page</Link>.
          </p>

          <h2 className={H2}>3. Acceptable use</h2>
          <p>
            Don&apos;t use the site to break the law, to send spam, or to try to disrupt it or get into parts of it you aren&apos;t authorised to use. We may block access that harms the site or other users.
          </p>

          <h2 className={H2}>4. Venue listings and owners</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>A basic listing is free and always will be. Claiming a listing is free and gives you the &quot;Verified by owner&quot; badge and a dashboard to edit it.</li>
            <li>You may claim a venue only if you own or manage it, or are authorised to act for it. We check claims, for example by comparing your email address with the venue&apos;s website, and may refuse or withdraw a claim.</li>
            <li>You are responsible for keeping what you add accurate and up to date. Don&apos;t add anything misleading, or photos and text you don&apos;t have the right to use.</li>
            <li>By adding text or photos to your listing, you allow us to publish, resize and display them on the site and in our newsletter, for as long as they are on your listing and for a reasonable time afterwards in copies we have already sent or cached.</li>
            <li>We may edit or remove listing content that is inaccurate, out of date or breaks these terms, and we may correct facts we have checked ourselves. We may remove a listing if a venue closes or is not a venue families can visit.</li>
          </ul>

          <h2 className={H2}>5. Premium</h2>
          <p>Premium is a paid plan for venues that have claimed their listing. It is a business subscription, not a consumer purchase.</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>What you get:</strong> the features listed on our <Link href="/pricing" className="text-purple-600 hover:underline">pricing page</Link> when you subscribe, including featured placement in your city and lead notifications by email. Featured placements are labelled as such on the site. Premium never changes a venue&apos;s ratings, reviews or the facilities we show, and we don&apos;t promise any number of visits, enquiries or bookings.</li>
            <li><strong>Price and payment:</strong> £24.99 a month or £249 a year, or the price shown on the pricing page when you subscribe. You pay by Direct Debit through Stripe, so you are covered by the Direct Debit Guarantee. We will give you at least 30 days&apos; notice by email before any price change applies to you.</li>
            <li><strong>Monthly plan:</strong> a rolling monthly contract with no minimum term. It renews each month until you cancel.</li>
            <li><strong>First month free:</strong> new Premium subscriptions on the monthly plan start with a 30-day free month. You set up your Direct Debit at sign-up, but nothing is collected until the free month ends; then the monthly plan starts at the normal price. We email you 3 days before it ends. If you cancel during the free month, Premium stays on until the free month ends and you pay nothing.</li>
            <li><strong>One free month per venue:</strong> each venue can have one free month, once. You won&apos;t be offered it if the venue, its premises, your email address or your bank account has already had a free month or a Premium subscription with us, including after cancelling and signing up again. If we find this only after sign-up, for example because the bank account was used for a free month for the same premises, the free month ends straight away and the monthly plan starts at the normal price. We tell you by email if that happens, and you can cancel at any time.</li>
            <li><strong>Annual plan:</strong> billed once a year in advance and renews each year until you cancel.</li>
            <li><strong>Cancelling:</strong> cancel any time from your owner dashboard, or by emailing {EMAIL}. Cancellation stops the next payment; Premium stays on until the end of the period you have already paid for. We don&apos;t refund part-used months or years, except where the law requires it or as set out below.</li>
            <li><strong>30-day money-back guarantee:</strong> if you&apos;re not happy with Premium, email {EMAIL} within 30 days of your first payment and we&apos;ll refund that payment in full, no questions asked. On the monthly plan your first payment is the one taken when your free month ends; on the annual plan it is your first annual payment. We cancel the subscription when we refund it, and your listing goes back to the free plan. The guarantee covers the first payment of each venue&apos;s first Premium subscription only, not later payments or a later subscription after cancelling.</li>
            <li><strong>Failed payments:</strong> if a Direct Debit fails, Premium features are paused until the payment goes through. If it can&apos;t be collected, the subscription ends.</li>
            <li><strong>If we end it:</strong> we may end Premium if your listing breaks these terms. If we stop offering Premium, or end yours for any other reason, we will refund the unused part of any period you have paid for.</li>
            <li>When Premium ends, your listing goes back to the free plan. It is not removed.</li>
          </ul>

          <h2 className={H2}>6. Bespoke plans</h2>
          <p>
            Bespoke plans are agreed individually. The price, what is included, the term and how to cancel are set out in the written quote you accept, and that quote takes priority over these terms where they differ. Unless the quote says otherwise, the 30-day money-back guarantee in section 5 also applies to the first payment of a Bespoke plan.
          </p>

          <h2 className={H2}>7. Our content</h2>
          <p>
            The site&apos;s design, guides and the way listings are put together belong to us. You are welcome to link to any page and to share venue pages. Venue names, logos and photos belong to their owners.
          </p>

          <h2 className={H2}>8. Liability</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>We work to keep listings accurate but can&apos;t guarantee that every detail is correct or current. We are not responsible for a venue&apos;s services, prices, safety or decisions, or for a wasted journey caused by details that changed.</li>
            <li>For venue owners on a paid plan, our total liability to you in any 12 months is limited to the amount you paid us in that period, and we aren&apos;t liable for loss of profit, business or goodwill.</li>
            <li>Nothing in these terms limits liability that can&apos;t legally be limited, such as for death or personal injury caused by negligence, or for fraud, and nothing affects your statutory rights.</li>
          </ul>

          <h2 className={H2}>9. Changes to these terms</h2>
          <p>
            We may update these terms. The date at the top shows when they last changed. If a change materially affects a paid plan, we will email subscribers at least 30 days before it applies to them.
          </p>

          <h2 className={H2}>10. Law</h2>
          <p>
            These terms are governed by the law of England and Wales, and disputes go to the courts of England and Wales. If you live in Scotland or Northern Ireland, you can also bring proceedings in your local courts.
          </p>

          <h2 className={H2}>Contact</h2>
          <p>Questions about these terms: {EMAIL}.</p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
