import type { Metadata } from 'next'
import Link from 'next/link'
import { POSTS } from '@/lib/blog'
import { SITE_URL } from '@/lib/site-data'

const CONTAINER = 'relative z-10 mx-auto w-full max-w-[860px] px-5 sm:px-8 lg:px-12'

export const metadata: Metadata = {
  title: 'Blog: Websites, AI Video Ads & Automation | HMA Solutions',
  description:
    'Guides from HMA Solutions on websites, AI video ads and automation for founders and small brands.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: 'Blog: Websites, AI Video Ads & Automation | HMA Solutions',
    description:
      'Guides from HMA Solutions on websites, AI video ads and automation for founders and small brands.',
    type: 'website',
    url: `${SITE_URL}/blog`,
    siteName: 'HMA Solutions',
    locale: 'en_US',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'HMA Solutions blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog: Websites, AI Video Ads & Automation | HMA Solutions',
    description:
      'Guides from HMA Solutions on websites, AI video ads and automation for founders and small brands.',
    creator: '@hmasolution',
    site: '@hmasolution',
    images: ['/og-image.png'],
  },
  // Keep an empty blog out of Google until the first post is live.
  robots: POSTS.length === 0 ? { index: false, follow: true } : undefined,
}

export default function BlogPage() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <main className="relative z-10 pb-20 sm:pb-28">
      <header className={`${CONTAINER} flex items-center justify-between py-6 sm:py-8`}>
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-[#15202F]">
          HMA Solutions
        </Link>
        <Link href="/#contact" className="rounded-full bg-[#15202F] px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-85">
          Let&apos;s Talk
        </Link>
      </header>

      <section className={`${CONTAINER} pt-8 sm:pt-14`}>
        <h1 className="text-[34px] sm:text-[clamp(2.4rem,5vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#15202F]">
          Blog
        </h1>
        <p className="mt-4 max-w-[600px] text-[15px] sm:text-[17px] leading-[1.6] text-[#536174]">
          Plain guides on websites, AI video ads and automation for founders and small brands.
        </p>

        {posts.length === 0 ? (
          <p className="mt-10 text-[15px] text-[#536174]">The first posts are coming soon.</p>
        ) : (
          <ul className="mt-10 border-t border-black/[0.08]">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-black/[0.08] py-5">
                <Link href={`/blog/${post.slug}`} className="group block">
                  <time dateTime={post.date} className="text-[12.5px] text-[#6B7280]">
                    {post.date}
                  </time>
                  <h2 className="mt-1 text-[19px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#15202F] group-hover:underline underline-offset-4">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#536174]">{post.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
