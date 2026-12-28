import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { POSTS, getPost } from '@/lib/blog'
import { SITE_URL } from '@/lib/site-data'

const CONTAINER = 'relative z-10 mx-auto w-full max-w-[760px] px-5 sm:px-8 lg:px-12'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const url = `${SITE_URL}/blog/${post.slug}`
  return {
    title: `${post.title} | HMA Solutions`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.description, type: 'article', url, publishedTime: post.date },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
    author: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }

  return (
    <main className="relative z-10 pb-20 sm:pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className={`${CONTAINER} py-6 sm:py-8`}>
        <Link href="/blog" className="text-[14px] font-medium text-[#15202F] hover:underline underline-offset-4">
          ← All posts
        </Link>
      </header>
      <article className={`${CONTAINER} pt-6 sm:pt-10`}>
        <time dateTime={post.date} className="text-[13px] text-[#6B7280]">
          {post.date}
        </time>
        <h1 className="mt-2 text-[30px] sm:text-[clamp(2.2rem,4.6vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#15202F]">
          {post.title}
        </h1>
        <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] leading-[1.7] text-[#2F3B4C]">
          {post.body.map((para, i) =>
            para.startsWith('## ') ? (
              <h2 key={i} className="pt-4 text-[22px] font-medium tracking-[-0.02em] text-[#15202F]">
                {para.slice(3)}
              </h2>
            ) : (
              <p key={i}>{para}</p>
            ),
          )}
        </div>
        <div className="mt-12 rounded-[22px] border border-black/[0.08] bg-white/70 p-6">
          <p className="text-[16px] font-medium text-[#15202F]">Need a website or AI video ads?</p>
          <Link href="/#contact" className="mt-3 inline-block rounded-full bg-[#15202F] px-5 py-2.5 text-[14px] font-medium text-white hover:opacity-85">
            Send a short brief
          </Link>
        </div>
      </article>
    </main>
  )
}
