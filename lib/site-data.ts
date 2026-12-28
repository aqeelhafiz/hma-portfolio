/* ============================================================
   SHARED SITE DATA
   Used by the home page, the service pages, the sitemap and
   the structured data (JSON-LD), so every page states the
   same facts in the same words.
   ============================================================ */

export const SITE_URL = 'https://www.hma.solutions'
export const EMAIL = 'hafiz.aqeel@hma.solutions'
export const WHATSAPP_URL = 'https://wa.me/923262851468'
/* ------------------------------------------------------------
   OFFER FACTS
   One place for the price, delivery time, reply time and the
   countries we target, so the hero, FAQ, service pages and
   schema always say the same thing.
   ------------------------------------------------------------ */

/** Starting price for a standard website, in US dollars. */
export const WEBSITE_FROM_USD = 500
/** Delivery time for a standard website. Bigger builds take longer (see FAQ). */
export const WEBSITE_DELIVERY = 'about 1 week'
/** Short line used under the hero and on the website service page. */
export const PRICE_LINE = `Websites from $${WEBSITE_FROM_USD}, live in ${WEBSITE_DELIVERY}`

/**
 * How fast a new enquiry gets an answer. Shown next to WhatsApp
 * and the contact form.
 * TODO(Hafiz): confirm this is a reply time you can keep.
 */
export const REPLY_TIME = 'within 24 hours'

/**
 * Optional booking link (Calendly, Cal.com, Google Calendar booking page).
 * Leave empty to hide the "Book a call" button.
 * TODO(Hafiz): add your booking link here if you want one.
 */
export const BOOKING_URL = ''

/**
 * Countries we focus on. Used in the schema (areaServed) and in
 * the "based in" line.
 * TODO(Hafiz): confirm or edit this list.
 */
export const TARGET_COUNTRIES = ['United Arab Emirates', 'Saudi Arabia', 'United Kingdom', 'United States']

export const BASED_IN =
  'Based in Pakistan. Working with brands worldwide, with a focus on the UAE, Saudi Arabia, the UK and the US'

/**
 * Real client feedback, shown on the home page and on the
 * matching service pages. Never add a review here that a client
 * did not actually write.
 */
export const CLIENT_QUOTES = {
  james: {
    name: 'James',
    service: 'AI Ads · Creative Editing',
    review:
      'Honestly, the AI ads turned out way better than I expected. The videos looked real, the editing was clean, and the hooks actually made my products look interesting. Really happy with how they came out.',
  },
  waqas: {
    name: 'Waqas',
    company: 'WaqasGFX',
    service: 'Website Design & Development',
    review:
      'Hafiz Aqeel did a great job with my website. I wanted something clean but still different from other design portfolios, and he understood the vibe pretty quickly. The animations and overall look came out really nice. Small details made a big difference.',
  },
  emma: {
    name: 'Emma',
    service: 'AI Ads · Product Videos',
    review:
      'The AI video ads came out really good. The product shots looked natural and the editing kept everything interesting without making it feel overdone. Definitely a much better way to show my products on social media.',
  },
}

export type ClientQuote = { name: string; company?: string; service: string; review: string }

/**
 * A before-and-after case study with real numbers.
 * Only fill this in with results a client has agreed you can share.
 */
export type CaseStudy = {
  client: string
  before: string
  after: string
  /** One measured result, e.g. "Enquiries went from 2 to 9 a month". */
  result: string
  href?: string
}

export const FAQS = [
  {
    q: 'What services do you provide?',
    a: 'I design and build websites and also make AI video ads, so your site and your ads come from one studio and look like one brand. I also build AI web apps and automations for founders and brands.',
  },
  {
    q: 'How much does a website cost?',
    a: `A standard website starts from $${WEBSITE_FROM_USD}, and advanced websites cost more. Web apps, AI ad campaigns and automations are priced per project. You get a clear quote with milestones before any work starts, with no hidden costs.`,
  },
  {
    q: 'How do revisions and milestone approvals work?',
    a: 'Work moves through deliberate checkpoints: discovery, high-fidelity design, and engineering preview. We review progress collaboratively at each stage so you are in control before moving forward.',
  },
  {
    q: 'Who owns the final code and creative assets?',
    a: 'You retain full intellectual property ownership of all custom code repositories, UI designs, and rendered master assets upon project completion and final settlement.',
  },
  {
    q: 'How long does a typical project take?',
    a: `A standard website is live in ${WEBSITE_DELIVERY}. Advanced websites, custom web apps and multi-ad AI campaigns generally take 3 to 6 weeks, depending on scope.`,
  },
  {
    q: 'Do you collaborate with international clients?',
    a: 'Yes. HMA Solutions is based in Pakistan and partners with founders and brands worldwide, using structured asynchronous Figma reviews, video walk-throughs, and direct messaging to maintain velocity across time zones.',
  },
  {
    q: 'How do we start a project?',
    a: `Send a short brief with the contact form, or message on WhatsApp or email with what you need, your timeline and your goals. You'll get a reply ${REPLY_TIME}.`,
  },
]

export type ServicePageData = {
  slug: string
  /** Short name used in links and breadcrumbs */
  name: string
  /** <title> tag, under ~60 characters */
  metaTitle: string
  /** Meta description, under ~160 characters */
  metaDescription: string
  eyebrow: string
  h1: string
  intro: string
  /** One plain line on what the AI actually does in this service. */
  aiDoes: string
  /** Optional price or timing line shown under the intro. */
  priceNote?: string
  /** Real client quotes for this service. */
  quotes: ClientQuote[]
  /**
   * Before-and-after case study. Left empty until there is a real
   * one to share; the section is hidden while this is null.
   */
  caseStudy: CaseStudy | null
  /** Optional list of example jobs this service can do (examples, not past projects). */
  examples?: string[]
  forWho: string[]
  deliverables: string[]
  tools: string[]
  process: { title: string; text: string }[]
  work: { title: string; text: string; href?: string }[]
  faqs: { q: string; a: string }[]
  inquiryMessage: string
  related: string[]
}

const OWNERSHIP_FAQ = FAQS[3]
const INTERNATIONAL_FAQ = FAQS[5]
const PRICING_FAQ = FAQS[1]

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'ai-website-design',
    name: 'AI Website Design',
    metaTitle: 'AI Website Design Services, Custom Built | HMA Solutions',
    metaDescription:
      'AI website design services for founders and brands: custom, fast, mobile-friendly Next.js websites, designed in Figma. You own the code.',
    eyebrow: 'Website Design & Development',
    h1: 'AI website design and development services',
    intro:
      'HMA Solutions offers AI website design and development for founders, creators and businesses. You get a custom website, not a template, built with Next.js, React and AI-assisted workflows. You work directly with Hafiz Muhammad Aqeel, the person who designs and codes it.',
    aiDoes:
      'AI speeds up the first drafts of layouts, copy and code. Every page is then designed for your brand, checked by hand and reviewed by you before it goes live.',
    priceNote: `${PRICE_LINE}. Advanced websites cost more.`,
    quotes: [CLIENT_QUOTES.waqas],
    // TODO(Hafiz): add a real before-and-after with numbers, e.g. a client's old site vs new site and
    // what changed (enquiries, speed, sales). Leave null until a client agrees you can share it.
    caseStudy: null,
    forWho: [
      'Founders and brands who want a website that looks different from a template',
      'Creators and studios who need a portfolio that loads fast and feels premium',
      'Businesses that want a site they fully own, with clean code they can grow',
    ],
    deliverables: [
      'Custom design system made in Figma',
      'Next.js codebase in TypeScript',
      'Responsive design, tested on mobile and desktop',
      'Smooth animations and micro-interactions',
      'Basic SEO setup: titles, descriptions and structured data',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma'],
    process: [
      { title: 'Discover', text: 'We agree on goals, pages, content and the look you want before any design starts.' },
      { title: 'Design', text: 'I design the pages, type and motion in Figma, and you review them.' },
      { title: 'Build', text: 'I build the site in Next.js and TypeScript, with a preview link you can check.' },
      { title: 'Launch', text: 'I test it across devices, tune its speed and put it live.' },
    ],
    work: [
      {
        title: 'WaqasGFX',
        text: 'Custom portfolio website for a thumbnail designer and video editor, built with Next.js and Framer Motion.',
        href: 'https://waqasgfx.com/',
      },
    ],
    faqs: [
      {
        q: 'What is AI website design?',
        a: 'Here it means a custom website where AI-assisted workflows are part of the build. The design is made for your brand in Figma, you review it, and the site is coded in Next.js and TypeScript.',
      },
      {
        q: 'Is this an AI website builder or a template?',
        a: 'No. Each site is designed and coded for the client, and you get the Next.js codebase.',
      },
      {
        q: 'Is SEO included in the website?',
        a: 'Basic SEO setup is included: page titles, descriptions and structured data. The site is also tested on mobile and desktop and tuned for speed before launch.',
      },
      {
        q: 'How long does a website take?',
        a: `A standard website is live in ${WEBSITE_DELIVERY}. Advanced websites and web applications generally take 3 to 6 weeks.`,
      },
      {
        q: 'How much does a website cost?',
        a: `A standard website starts from $${WEBSITE_FROM_USD}. Advanced websites with more pages or custom features cost more, and you get a clear quote before work starts.`,
      },
      OWNERSHIP_FAQ,
      INTERNATIONAL_FAQ,
    ],
    inquiryMessage: "Hi HMA, I'd like to discuss a website project.",
    related: ['ai-web-apps', 'ai-video-ads'],
  },
  {
    slug: 'ai-video-ads',
    name: 'AI Video Ads',
    metaTitle: 'AI Video Ads, UGC Ads & Product Videos | HMA Solutions',
    metaDescription:
      'AI video ads for ecommerce and product brands: AI UGC-style ads, product videos and CGI visuals in 4K, with 9:16 and 16:9 versions.',
    eyebrow: 'Product & UGC Commercials',
    h1: 'AI video ads and product videos for brands',
    intro:
      'HMA Solutions makes AI video ads for ecommerce and product brands: AI product videos and commercials, UGC-style ads and photorealistic CGI product visuals. Each ad is made for social media, with cuts for Reels, TikTok, Shorts and YouTube.',
    aiDoes:
      'AI generates the video shots and product visuals from your product and brief. I write the script and hook, pick the best shots, edit the ad and add the sound.',
    quotes: [CLIENT_QUOTES.james, CLIENT_QUOTES.emma],
    // TODO(Hafiz): add a real result from a client ad, e.g. old ad vs AI ad and the change in
    // views, click rate or sales. Leave null until a client agrees you can share it.
    caseStudy: null,
    forWho: [
      'Ecommerce brands that need fresh ad creative without a full film shoot',
      'Product brands launching on Instagram, TikTok or YouTube',
      'Founders who want cinematic product videos for their website and ads',
    ],
    deliverables: [
      '4K master cut',
      'Social versions in 9:16 and 16:9',
      'Sound design',
      'AI product visuals and stills',
    ],
    tools: ['Generative AI video', 'CGI', 'Sound design', 'Video editing'],
    process: [
      { title: 'Brief', text: 'We agree on the product, the audience, the hook and where the ad will run.' },
      { title: 'Concept', text: 'I plan the scenes, the look and the script, and you approve the direction.' },
      { title: 'Produce', text: 'I generate the shots, edit the ad and add sound design.' },
      { title: 'Deliver', text: 'You get the 4K master and social versions, ready to post or run as ads.' },
    ],
    work: [
      {
        title: 'Sneaker Campaign',
        text: 'Concept project: a cinematic AI-generated sneaker campaign with photorealistic materials and studio-style lighting.',
      },
      {
        title: 'Perfume Film',
        text: 'Concept project: a luxury fragrance film made with fluid CGI visuals, atmospheric lighting and sound design.',
      },
    ],
    faqs: [
      {
        q: 'Do AI video ads need a film shoot?',
        a: 'No full film shoot is needed. The shots are generated with AI and CGI, then edited with sound design. We agree on the product, audience and hook in the brief.',
      },
      {
        q: 'Are the UGC-style ads made by real creators?',
        a: 'No. They are AI-generated ads in a user-generated content style, so they should not be presented as real customer reviews.',
      },
      {
        q: 'How long does an AI ad campaign take?',
        a: 'Multi-asset AI commercial campaigns generally take 3 to 6 weeks, depending on how many ads and versions you need.',
      },
      {
        q: 'What formats do I get?',
        a: 'You get a 4K master cut plus social versions in 9:16 (Reels, TikTok, Shorts) and 16:9 (YouTube and websites), with sound design.',
      },
      {
        q: 'Who owns the final ads?',
        a: 'You own the final video files, cuts and stills once the project is complete and paid, and you can run them as ads on any platform.',
      },
      INTERNATIONAL_FAQ,
    ],
    inquiryMessage: "Hi HMA, I'd like to discuss an AI ad campaign.",
    related: ['ai-website-design', 'ai-automation'],
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation',
    metaTitle: 'AI Automation Agency & AI Agent Services | HMA Solutions',
    metaDescription:
      'AI automation services for businesses: custom AI agents, AI workflow automation and content pipelines that connect your tools and cut manual work.',
    eyebrow: 'Creative Systems & Automations',
    h1: 'AI automation services and AI agents for business',
    intro:
      'HMA Solutions is an AI automation agency that builds custom AI agents, AI workflow automations and AI content pipelines. The goal is simple: take repeated manual work off your team so you can produce more with the same people.',
    aiDoes:
      'AI handles the steps that need reading or writing, like sorting messages, drafting replies or summing up reports. The rest is regular automation that moves data between your tools.',
    quotes: [],
    // TODO(Hafiz): add a real automation you built, with the hours or steps it saves each week.
    // Leave null until a client agrees you can share it.
    caseStudy: null,
    // TODO(Hafiz): add a starting price for automations if you want one shown (e.g. priceNote: 'Automations from $___').
    examples: [
      'New leads from your website or WhatsApp saved to a sheet or CRM, with a reply drafted',
      'Replies drafted for the questions customers ask most',
      'A weekly sales or ad report sent to your inbox',
      'Social posts published on schedule from a content sheet',
      'Payment and invoice reminders sent on time',
      'Product descriptions and ad captions written in your set format',
    ],
    forWho: [
      'Teams that repeat the same tasks every day by hand',
      'Brands that need more content than their team can produce',
      'Businesses that want their tools to talk to each other',
    ],
    deliverables: [
      'Custom AI pipeline',
      'Workflow design and setup',
      'Integration with your existing tools',
      'Support after launch',
    ],
    tools: ['LLM agents', 'Python', 'Workflow automation', 'API integrations'],
    process: [
      { title: 'Map', text: 'We look at the work your team does by hand and pick what to automate first.' },
      { title: 'Design', text: 'I plan the workflow, the tools it connects and where AI fits in.' },
      { title: 'Build', text: 'I build and test the automation with your real data and tools.' },
      { title: 'Hand over', text: 'It goes live, and I show your team how to use it and stay on hand for support.' },
    ],
    work: [],
    faqs: [
      {
        q: 'What is AI workflow automation?',
        a: 'It connects your tools so repeated steps run on their own, with AI used where a step involves reading, sorting or writing content.',
      },
      {
        q: 'Do I need to replace my current tools?',
        a: 'The work starts from the tools you already use. The automation is built to connect with them and tested with your real data.',
      },
      {
        q: 'What can be automated?',
        a: 'Repeated tasks that follow clear steps, like moving data between tools, sorting messages, preparing reports or producing content in a set format, are good places to start.',
      },
      OWNERSHIP_FAQ,
      PRICING_FAQ,
      INTERNATIONAL_FAQ,
    ],
    inquiryMessage: "Hi HMA, I'd like to discuss a creative automation project.",
    related: ['ai-web-apps', 'ai-video-ads'],
  },
  {
    slug: 'ai-web-apps',
    name: 'AI Web Apps',
    metaTitle: 'AI App Development Company for Web Apps | HMA Solutions',
    metaDescription:
      'AI web app development for founders and businesses: full-stack apps with generative AI features, built with Next.js, Node.js and Python.',
    eyebrow: 'AI-Powered Web Applications',
    h1: 'AI web app development services',
    intro:
      'HMA Solutions is an AI app development company focused on web apps. It builds full-stack applications with generative AI features and clean, modern interfaces. From first idea to launch, you work directly with the person who designs and builds your app.',
    aiDoes:
      'AI models like Claude or ChatGPT are connected to your app for features such as chat, writing, search or summaries. The app around them is designed and coded for your users.',
    quotes: [],
    // TODO(Hafiz): add a real web app you built, with what it does and one measured result.
    // Leave null until a client agrees you can share it.
    caseStudy: null,
    forWho: [
      'Founders turning an AI idea into a working product',
      'Businesses adding AI features to an internal tool or client portal',
      'Teams that need a fast, well-designed front end for an AI workflow',
    ],
    deliverables: [
      'Product and interface design in Figma',
      'Full-stack Next.js application',
      'Generative AI features connected to your app',
      'Deployment and launch support',
    ],
    tools: ['Next.js', 'React', 'Node.js', 'TypeScript', 'Python', 'Claude', 'ChatGPT'],
    process: [
      { title: 'Discover', text: 'We agree on the problem, the users and the features for the first version.' },
      { title: 'Design', text: 'I design the screens and flows in Figma, and you review them.' },
      { title: 'Build', text: 'I build the app and its AI features, with preview links along the way.' },
      { title: 'Launch', text: 'I test it, tune its speed and deploy it.' },
    ],
    work: [],
    faqs: [
      {
        q: 'Can you add AI features to an existing tool or portal?',
        a: 'Yes. Adding AI features to an internal tool or client portal is one of the things this service covers. We first agree on the problem, the users and the features.',
      },
      {
        q: 'Do you build native mobile apps?',
        a: 'This service covers web applications, which run in the browser. Get in touch if you are unsure which one your idea needs.',
      },
      {
        q: 'How long does an AI web app take?',
        a: 'Custom web applications generally take 3 to 6 weeks, depending on scope.',
      },
      OWNERSHIP_FAQ,
      PRICING_FAQ,
      INTERNATIONAL_FAQ,
    ],
    inquiryMessage: "Hi HMA, I'd like to discuss an AI web app.",
    related: ['ai-website-design', 'ai-automation'],
  },
]

export function getServicePage(slug: string) {
  const page = SERVICE_PAGES.find((p) => p.slug === slug)
  if (!page) throw new Error(`Unknown service page: ${slug}`)
  return page
}
