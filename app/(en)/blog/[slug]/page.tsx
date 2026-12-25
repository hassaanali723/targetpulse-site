import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AltCtaBand from '@/components/alternatives/AltCtaBand'
import JsonLd from '@/components/JsonLd'
import { articleLd, breadcrumbTrailLd } from '@/lib/schema'
import { getImageDimensions, getPostBySlug, getPostSlugs } from '@/lib/blog'
import { CLUSTERS, hreflangAlternates, type ClusterId } from '@/lib/i18n/clusters'
import TableOfContents from '@/components/blog/TableOfContents'
import { Home, ChevronRight } from 'lucide-react'

export const dynamicParams = false

// Posts that also exist in Italian carry hreflang tags; the rest do not.
function clusterFor(slug: string): ClusterId | undefined {
  const path = `/blog/${slug}`
  for (const [id, c] of Object.entries(CLUSTERS)) {
    if ((c as { en: string }).en === path) return id as ClusterId
  }
  return undefined
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

function formatDate(iso: string): string {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ]
  if (!y || !m || !d) return iso
  return `${d} ${months[m - 1]} ${y}`
}

// Slightly varied CTA headline per article; the offer line is fixed in AltCtaBand.
const CTA_HEADLINE: Record<string, string> = {
  'what-is-a-catch-all-email-address': 'See what your catch-all addresses really are',
  'why-cold-emails-bounce': 'Cut your bounce rate before the next send',
  'good-bounce-rate-for-cold-email': 'Get your bounce rate under control',
  'what-is-a-secure-email-gateway': 'Verify addresses behind email gateways',
  'what-does-risky-mean-in-email-verification': 'Turn Risky rows into real answers',
  'best-email-verification-tools': 'Resolve the catch-all and SEG rows others flag',
  'cold-email-templates': 'Verify your list before the first send',
  'email-address-examples': 'Check that an email address really exists',
  'how-to-end-an-email': 'Make sure your email reaches a real inbox',
  'how-long-to-warm-up-email-domain': 'Verify your first campaign list before you send',
  'how-to-check-if-email-domain-is-blacklisted': 'Check and protect your sender reputation',
  'how-to-improve-email-deliverability': 'Protect your sender reputation before your next send',
  'outgrow-review': 'Verify Outgrow quiz leads before sending CRM campaigns',
  'what-is-outgrow': 'Verify calculator and quiz signups before your next send',
  'outgrow-login': 'Clean bounced quiz signups from your Outgrow workspace',
  'outgrow-quiz-maker': 'Stop fake Outgrow quiz emails from harming deliverability',
  'outgrow-google-sheets-integration': 'Verify Outgrow leads synced into Google Sheets',
  'outgrow-guide': 'Verify every lead collected from your Outgrow calculators',
  'mailerlite-review': 'Clean MailerLite subscriber lists before your next send',
  'what-is-mailerlite': 'Verify imported MailerLite contacts before sending campaigns',
  'mailerlite-login': 'Clean bounced addresses inside your MailerLite workspace',
  'mailerlite-automation': 'Stop fake signups from hitting MailerLite automations',
  'mailerlite-integrations': 'Verify synced MailerLite contacts before they bounce',
  'mailerlite-guide': 'Clean your list before launching your first MailerLite send',
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  const url = `https://giggal.ai/blog/${post.slug}`
  const cluster = clusterFor(post.slug)
  const ogImagePath = post.image || '/og-card.png'
  const ogImageUrl = post.image ? `https://giggal.ai${post.image}` : 'https://giggal.ai/og-card.png'
  const { width: imgWidth, height: imgHeight } = getImageDimensions(ogImagePath)
  const imgAlt = post.image ? (post.imageAlt || post.title) : 'Giggal.ai email verification'
  return {
    title: post.seoTitle || post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
      ...(cluster ? { languages: hreflangAlternates(cluster) } : {}),
    },
    openGraph: {
      siteName: 'Giggal.ai',
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      images: [
        {
          url: ogImageUrl,
          width: imgWidth,
          height: imgHeight,
          alt: imgAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [
        {
          url: ogImageUrl,
          alt: imgAlt,
        },
      ],
    },
  }
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  return (
    <main className="relative min-h-screen bg-slate-50 grid-lines overflow-x-clip text-slate-800 antialiased">
      <JsonLd
        data={breadcrumbTrailLd([
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={articleLd({
          title: post.title,
          description: post.description,
          slug: post.slug,
          datePublished: post.date,
          dateModified: post.updated || post.date,
          image: post.image,
        })}
      />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px] -z-10 pointer-events-none" />

      <Navbar />

      <article
        className={`mx-auto px-6 pt-28 md:pt-32 pb-16 ${
          post.toc.length >= 4 ? 'max-w-6xl' : 'max-w-3xl'
        }`}
      >
        <nav aria-label="Breadcrumb" className="blog-breadcrumb">
          <Link href="/">
            <Home aria-hidden="true" />
            Home
          </Link>
          <ChevronRight aria-hidden="true" className="sep" />
          <Link href="/blog">Blog</Link>
          <ChevronRight aria-hidden="true" className="sep" />
          <span className="current" aria-current="page">
            {post.title}
          </span>
        </nav>

        <div
          className={
            post.toc.length >= 4
              ? 'mt-6 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16'
              : 'mt-6'
          }
        >
          {post.toc.length >= 4 && (
            <aside className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-auto pr-2">
                <TableOfContents items={post.toc} variant="side" />
              </div>
            </aside>
          )}

          <div className="min-w-0">
            {/* Cover banners are 1200x630, so the frame uses that ratio and
                nothing is cropped. */}
            {post.image && (
              <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 card-vivid-shadow">
                <Image
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover"
                />
              </div>
            )}

            <h1 className="mt-8 text-3xl md:text-4xl font-black tracking-tight leading-[1.1] text-slate-900">
              {post.title}
            </h1>

            <div className="mt-4 text-sm text-slate-500 font-medium">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </div>

            {post.toc.length >= 4 && (
              <div className="lg:hidden mt-8">
                <TableOfContents items={post.toc} variant="box" />
              </div>
            )}

            <div
              className="blog-prose mt-10"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </div>
        </div>
      </article>

      <AltCtaBand headline={CTA_HEADLINE[post.slug] || 'Verify your list with Giggal.ai'} />

      <Footer />
    </main>
  )
}
