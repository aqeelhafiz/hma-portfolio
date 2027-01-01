import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BASED_IN,
  BOOKING_URL,
  EMAIL,
  REPLY_TIME,
  SERVICE_PAGES,
  SITE_URL,
  TARGET_COUNTRIES,
  WHATSAPP_URL,
  type ServicePageData,
} from '@/lib/site-data'

const CONTAINER = 'relative z-10 mx-auto w-full max-w-[1100px] px-5 sm:px-8 lg:px-12'

export function serviceMetadata(page: ServicePageData): Metadata {
  const url = `${SITE_URL}/${page.slug}`
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: ['HMA Solutions', ...page.keywords],
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      type: 'website',
      url,
      siteName: 'HMA Solutions',
      locale: 'en_US',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: page.metaTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
      creator: '@hmasolution',
      site: '@hmasolution',
      images: ['/og-image.png'],
    },
  }
}

function serviceJsonLd(page: ServicePageData) {
  const url = `${SITE_URL}/${page.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: 'en-US',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${url}#service` },
        mainEntity: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}/og-image.png` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.serviceName,
        serviceType: page.name,
        description: page.metaDescription,
        url,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: [
          ...TARGET_COUNTRIES.map((name) => ({ '@type': 'Country', name })),
          'Worldwide',
        ],
        audience: { '@type': 'BusinessAudience', audienceType: 'Founders, startups, ecommerce brands and small businesses' },
        ...(page.priceFromUsd
          ? {
              offers: {
                '@type': 'Offer',
                url,
                priceCurrency: 'USD',
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: page.priceFromUsd,
                  priceCurrency: 'USD',
                },
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        isPartOf: { '@id': `${url}#webpage` },
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

/**
 * Renders a paragraph where [link text](/path) becomes an internal link,
 * styled like the other text links on the page.
 */
function LinkedText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]*\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/)
        if (!m) return part
        return (
          <Link key={i} href={m[2]} className="font-medium text-[#15202F] underline decoration-black/20 underline-offset-4 hover:decoration-[#15202F]">
            {m[1]}
          </Link>
        )
      })}
    </>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[22px] sm:text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-[#15202F]">
      {children}
    </h2>
  )
}

export default function ServicePage({ page }: { page: ServicePageData }) {
  const inquiry = `${WHATSAPP_URL}?text=${encodeURIComponent(page.inquiryMessage)}`
  const related = SERVICE_PAGES.filter((p) => page.related.includes(p.slug))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(page)) }}
      />

      <header className={`${CONTAINER} flex items-center justify-between py-6 sm:py-8`}>
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-[#15202F]">
          HMA Solutions
        </Link>
        <a
          href={inquiry}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#15202F] px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-85"
        >
          Let&apos;s Talk
        </a>
      </header>

      <main className="relative z-10 pb-20 sm:pb-28">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className={`${CONTAINER} text-[12.5px] text-[#6B7280]`}>
          <Link href="/" className="hover:text-[#15202F]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#15202F]">{page.name}</span>
        </nav>

        {/* Hero */}
        <section className={`${CONTAINER} pt-8 sm:pt-14`}>
          <p className="text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.18em] text-[#536174]">
            {page.eyebrow}
          </p>
          <h1 className="mt-4 max-w-[860px] text-[34px] sm:text-[clamp(2.6rem,5.4vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[#15202F]">
            {page.h1.charAt(0).toUpperCase() + page.h1.slice(1)}
          </h1>
          <p className="mt-5 sm:mt-7 max-w-[680px] text-[15px] sm:text-[18px] leading-[1.6] text-[#536174]">
            {page.intro}
          </p>
          {page.priceNote && (
            <p className="mt-4 text-[15px] sm:text-[16px] font-medium text-[#15202F]">{page.priceNote}</p>
          )}
          <p className="mt-3 text-[13px] sm:text-[14px] text-[#6B7280]">{BASED_IN}.</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={inquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#15202F] px-6 py-3 text-[14px] font-medium text-white transition-opacity hover:opacity-85"
            >
              Discuss your project on WhatsApp
            </a>
            <Link href="/#contact" className="text-[14px] font-medium text-[#15202F] underline decoration-black/20 underline-offset-4 hover:decoration-[#15202F]">
              or send a short brief
            </Link>
            {BOOKING_URL && (
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-[14px] font-medium text-[#15202F] underline decoration-black/20 underline-offset-4 hover:decoration-[#15202F]">
                Book a call
              </a>
            )}
          </div>
          <p className="mt-3 text-[13px] text-[#6B7280]">Replies {REPLY_TIME}.</p>
        </section>

        {/* What the AI actually does */}
        <section className={`${CONTAINER} mt-14 sm:mt-20`}>
          <div className="rounded-[20px] border border-black/[0.08] bg-white/70 p-5 sm:p-7 max-w-[820px]">
            <h2 className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#536174]">What the AI actually does</h2>
            <p className="mt-3 text-[15px] sm:text-[17px] leading-[1.6] text-[#15202F]">{page.aiDoes}</p>
          </div>
        </section>

        {/* Who it's for + what you get */}
        <section className={`${CONTAINER} mt-16 sm:mt-24 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionTitle>Who it&apos;s for</SectionTitle>
            <ul className="mt-5 space-y-3 text-[15px] sm:text-[16px] leading-[1.55] text-[#536174]">
              {page.forWho.map((item) => (
                <li key={item} className="border-b border-black/[0.08] pb-3">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle>What you get</SectionTitle>
            <ul className="mt-5 space-y-3 text-[15px] sm:text-[16px] leading-[1.55] text-[#536174]">
              {page.deliverables.map((item) => (
                <li key={item} className="border-b border-black/[0.08] pb-3">{item}</li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] text-[#6B7280]">
              Tools: {page.tools.join(' · ')}
            </p>
          </div>
        </section>

        {/* Business types */}
        {page.businessTypes && page.businessTypes.length > 0 && (
          <section className={`${CONTAINER} mt-16 sm:mt-24`}>
            <SectionTitle>Businesses it fits</SectionTitle>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.businessTypes.map((b) => (
                <li key={b.name} className="rounded-[20px] border border-black/[0.08] bg-white/70 p-5">
                  <h3 className="text-[16px] font-medium text-[#15202F]">{b.name}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#536174]">{b.text}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Longer explainer sections */}
        {page.details?.map((d) => (
          <section key={d.title} className={`${CONTAINER} mt-16 sm:mt-24`}>
            <div className="max-w-[760px]">
              <SectionTitle>{d.title}</SectionTitle>
              <div className="mt-5 space-y-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#536174]">
                {d.paragraphs.map((p) => (
                  <p key={p}>
                    <LinkedText text={p} />
                  </p>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Examples */}
        {page.examples && page.examples.length > 0 && (
          <section className={`${CONTAINER} mt-16 sm:mt-24`}>
            <SectionTitle>{page.examplesTitle ?? 'Examples of what can be automated'}</SectionTitle>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {page.examples.map((item) => (
                <li key={item} className="rounded-[16px] border border-black/[0.08] bg-white/70 px-4 py-3.5 text-[14.5px] leading-[1.5] text-[#536174]">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Process */}
        <section className={`${CONTAINER} mt-16 sm:mt-24`}>
          <SectionTitle>How it works</SectionTitle>
          <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.process.map((step, i) => (
              <li key={step.title} className="rounded-[20px] border border-black/[0.08] bg-white/70 p-5">
                <span className="font-mono text-[12px] text-[#6B7280]">0{i + 1}</span>
                <h3 className="mt-2 text-[17px] font-medium text-[#15202F]">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#536174]">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Work */}
        {page.work.length > 0 && (
          <section className={`${CONTAINER} mt-16 sm:mt-24`}>
            <SectionTitle>Selected work</SectionTitle>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {page.work.map((w) => (
                <article key={w.title} className="rounded-[20px] border border-black/[0.08] bg-white/70 p-5 sm:p-6">
                  <h3 className="text-[18px] font-medium text-[#15202F]">{w.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#536174]">{w.text}</p>
                  {w.href && (
                    <a href={w.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[13.5px] font-medium text-[#15202F] underline decoration-black/20 underline-offset-4 hover:decoration-[#15202F]">
                      View site
                    </a>
                  )}
                </article>
              ))}
            </div>
            <p className="mt-4 text-[13.5px] text-[#536174]">
              <Link href="/#work" className="font-medium text-[#15202F] underline decoration-black/20 underline-offset-4 hover:decoration-[#15202F]">
                See all work on the home page
              </Link>
            </p>
          </section>
        )}

        {/* Proof: real case study and client quotes for this service */}
        {(page.caseStudy || page.quotes.length > 0) && (
          <section className={`${CONTAINER} mt-16 sm:mt-24`}>
            <SectionTitle>Proof</SectionTitle>
            {page.caseStudy && (
              <article className="mt-6 rounded-[20px] border border-black/[0.08] bg-white/70 p-5 sm:p-7">
                <h3 className="text-[18px] font-medium text-[#15202F]">{page.caseStudy.client}</h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#6B7280]">Before</p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#536174]">{page.caseStudy.before}</p>
                  </div>
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#6B7280]">After</p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#536174]">{page.caseStudy.after}</p>
                  </div>
                </div>
                <p className="mt-4 text-[16px] font-medium text-[#15202F]">{page.caseStudy.result}</p>
                {page.caseStudy.href && (
                  <a href={page.caseStudy.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[13.5px] font-medium text-[#15202F] underline decoration-black/20 underline-offset-4 hover:decoration-[#15202F]">
                    See the project
                  </a>
                )}
              </article>
            )}
            {page.quotes.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {page.quotes.map((q) => (
                  <figure key={q.name} className="rounded-[20px] border border-black/[0.08] bg-white/70 p-5 sm:p-6">
                    <blockquote className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#15202F]">&ldquo;{q.review}&rdquo;</blockquote>
                    <figcaption className="mt-3 text-[13px] text-[#6B7280]">
                      {q.name}
                      {q.company ? `, ${q.company}` : ''} · {q.service}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        )}

        {/* FAQ */}
        <section className={`${CONTAINER} mt-16 sm:mt-24`}>
          <SectionTitle>Questions, answered</SectionTitle>
          <div className="mt-6 border-t border-black/[0.08]">
            {page.faqs.map((f) => (
              <details key={f.q} className="group border-b border-black/[0.08] py-4 sm:py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[16px] sm:text-[18px] font-medium text-[#15202F]">
                  <h3>{f.q}</h3>
                  <span aria-hidden="true" className="text-[18px] font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-[680px] text-[14px] sm:text-[15px] leading-[1.6] text-[#536174]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related + CTA */}
        <section className={`${CONTAINER} mt-16 sm:mt-24`}>
          <div className="rounded-[28px] border border-black/[0.08] bg-white/70 p-6 sm:p-10">
            <SectionTitle>Have a project in mind?</SectionTitle>
            <p className="mt-3 max-w-[560px] text-[15px] leading-[1.6] text-[#536174]">
              Send your idea, timeline and goals on WhatsApp, email or the short form on the home page. You&apos;ll hear back from Hafiz directly, {REPLY_TIME}.
            </p>
            <a
              href={inquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-[#15202F] px-6 py-3 text-[14px] font-medium text-white transition-opacity hover:opacity-85"
            >
              Start a project
            </a>
          </div>

          {related.length > 0 && (
            <nav aria-label="Related services" className="mt-10">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#6B7280]">Related services</p>
              {page.relatedText ? (
                <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="block h-full rounded-[20px] border border-black/[0.08] bg-white/70 p-5 hover:border-black/30">
                        <span className="text-[16px] font-medium text-[#15202F]">{r.name}</span>
                        {page.relatedText?.[r.slug] && (
                          <span className="mt-2 block text-[14px] leading-[1.55] text-[#536174]">{page.relatedText[r.slug]}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-3 flex flex-wrap gap-3">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="inline-block rounded-full border border-black/[0.1] bg-white/70 px-4 py-2 text-[14px] font-medium text-[#15202F] hover:border-black/30">
                        {r.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </nav>
          )}
        </section>
      </main>

      <footer className={`${CONTAINER} border-t border-black/[0.06] py-8 text-[13px] text-[#6B7280]`}>
        <nav aria-label="Services" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/" className="hover:text-[#15202F]">Home</Link>
          {SERVICE_PAGES.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="hover:text-[#15202F]">{p.name}</Link>
          ))}
        </nav>
        <p className="mt-4">© HMA Solutions · {BASED_IN}</p>
      </footer>
    </>
  )
}
