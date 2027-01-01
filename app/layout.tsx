import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { SITE_URL, TARGET_COUNTRIES, WEBSITE_FROM_USD } from '@/lib/site-data'
import IntroLoader from '@/src/components/ui/intro-loader'
import SmoothScroll from '@/src/components/ui/smooth-scroll'
import ScrollProgressBar from '@/src/components/ui/scroll-progress-bar'
import CustomCursor from '@/src/components/ui/custom-cursor'

// Typography system: Modern Clean Sans-Serif (Geist) + Elegant High-Contrast Italic Serif (Instrument Serif)
const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

// Plain, factual summary of the business, used in the structured data so
// search engines and AI assistants describe HMA Solutions the same way.
const ORG_DESCRIPTION =
  'HMA Solutions is an AI creative studio founded by Hafiz Muhammad Aqeel. It designs custom websites, makes AI video ads and builds AI web apps and workflow automations for founders, startups, ecommerce brands and small businesses worldwide.'

const HOME_TITLE = 'AI Websites, Video Ads & Automation | HMA Solutions'
const HOME_DESCRIPTION =
  'HMA Solutions builds custom websites, creates AI video ads and automates business workflows for founders, startups and ecommerce brands worldwide.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hma.solutions'),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: [
    'HMA Solutions',
    'AI creative studio',
    'AI website design',
    'AI video ads',
    'AI automation services',
    'AI web app development',
    'Hafiz Muhammad Aqeel',
  ],
  authors: [{ name: 'Hafiz Muhammad Aqeel', url: 'https://www.hma.solutions' }],
  creator: 'Hafiz Muhammad Aqeel',
  publisher: 'HMA Solutions',
  alternates: {
    canonical: 'https://www.hma.solutions/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: 'website',
    url: 'https://www.hma.solutions/',
    siteName: 'HMA Solutions',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HMA Solutions: AI websites, video ads and automation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    creator: '@hmasolution',
    site: '@hmasolution',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      // One entity for the business: an Organization that is also a
      // ProfessionalService (a LocalBusiness type), so search engines see
      // one HMA Solutions instead of two.
      '@type': ['Organization', 'ProfessionalService'],
      '@id': 'https://www.hma.solutions/#organization',
      name: 'HMA Solutions',
      url: 'https://www.hma.solutions/',
      email: 'hafiz.aqeel@hma.solutions',
      description:
        ORG_DESCRIPTION,
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.hma.solutions/images/hma_logo_exact@2x.png',
        caption: 'HMA Solutions Logo',
      },
      image: 'https://www.hma.solutions/og-image.png',
      telephone: '+923262851468',
      priceRange: `From $${WEBSITE_FROM_USD}`,
      founder: {
        '@id': 'https://www.hma.solutions/#founder',
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'PK',
      },
      areaServed: [
        ...TARGET_COUNTRIES.map((name) => ({ '@type': 'Country', name })),
        'Worldwide',
      ],
      knowsAbout: [
        'AI website design',
        'Web development',
        'AI web applications',
        'AI video ads',
        'AI product commercials',
        'AI agents',
        'Workflow automation',
      ],
      sameAs: [
        'https://www.instagram.com/hmasolution/',
        'https://x.com/hmasolution',
        'https://web.facebook.com/hmasolution',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'hafiz.aqeel@hma.solutions',
        telephone: '+923262851468',
        availableLanguage: ['English', 'Urdu'],
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'HMA Solutions Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              '@id': `${SITE_URL}/ai-website-design#service`,
              name: 'Custom website design and development',
              url: `${SITE_URL}/ai-website-design`,
              description:
                'Custom, mobile-friendly Next.js websites for founders and small businesses, designed in Figma and coded in TypeScript.',
            },
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: WEBSITE_FROM_USD,
              priceCurrency: 'USD',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              '@id': `${SITE_URL}/ai-web-apps#service`,
              name: 'AI web app development',
              url: `${SITE_URL}/ai-web-apps`,
              description:
                'Custom AI web applications, such as client portals and internal tools, built with Next.js, Node.js and Python.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              '@id': `${SITE_URL}/ai-automation#service`,
              name: 'AI workflow automation and custom AI agents',
              url: `${SITE_URL}/ai-automation`,
              description:
                'Custom AI agents and workflow automations that connect business tools and reduce manual work.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              '@id': `${SITE_URL}/ai-video-ads#service`,
              name: 'AI video ads and AI commercials',
              url: `${SITE_URL}/ai-video-ads`,
              description:
                'AI commercials, UGC-style ads and product videos for ecommerce brands, in 4K with 9:16 and 16:9 versions.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Digital Branding & Creative Solutions',
              description:
                'Comprehensive digital identity design, visual hierarchy, and cohesive brand storytelling.',
            },
          },
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://www.hma.solutions/#founder',
      name: 'Hafiz Muhammad Aqeel',
      jobTitle: 'Founder',
      worksFor: {
        '@id': 'https://www.hma.solutions/#organization',
      },
      email: 'hafiz.aqeel@hma.solutions',
      image: 'https://www.hma.solutions/portrait.jpg',
      url: 'https://www.hma.solutions/',
      sameAs: [
        'https://www.instagram.com/hmasolution/',
        'https://x.com/hmasolution',
        'https://web.facebook.com/hmasolution',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.hma.solutions/#website',
      url: 'https://www.hma.solutions/',
      name: 'HMA Solutions',
      alternateName: 'hma.solutions',
      publisher: {
        '@id': 'https://www.hma.solutions/#organization',
      },
      description:
        ORG_DESCRIPTION,
      inLanguage: 'en-US',
    },
  ],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F6F7F8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <IntroLoader />
        <ScrollProgressBar />
        <CustomCursor />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
