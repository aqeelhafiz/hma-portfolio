/* ============================================================
   SHARED SITE DATA
   Used by the home page, the service pages, the sitemap and
   the structured data (JSON-LD), so every page states the
   same facts in the same words.
   ============================================================ */

export const SITE_URL = 'https://www.hma.solutions'
export const EMAIL = 'hafiz.aqeel@hma.solutions'
export const WHATSAPP_URL = 'https://wa.me/923262851468'
export const BASED_IN = 'Based in Pakistan, working with clients worldwide'

export const FAQS = [
  {
    q: 'What services do you provide?',
    a: 'I design and build bespoke high-performance websites, produce AI-powered product and commercial video assets, and engineer creative automation workflows for founders and digital brands.',
  },
  {
    q: 'How is project pricing determined?',
    a: 'Pricing is structured on a clear, flat project basis based on technical scope, design complexity, and schedule requirements. You receive an itemized proposal with clear milestones and no hidden surprises.',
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
    a: 'Timelines vary by scope. A focused portfolio or landing page typically takes 2 to 3 weeks, while custom web applications or multi-asset AI commercial campaigns generally range between 3 to 6 weeks.',
  },
  {
    q: 'Do you collaborate with international clients?',
    a: 'Yes. HMA Solutions is based in Pakistan and partners with founders and brands worldwide, using structured asynchronous Figma reviews, video walk-throughs, and direct messaging to maintain velocity across time zones.',
  },
  {
    q: 'How do we start a project?',
    a: "Reach out via WhatsApp or email with your project overview, timeline, and goals. We'll review your scope and determine the right creative and technical approach.",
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
        a: 'A focused portfolio or landing page typically takes 2 to 3 weeks. Larger custom sites and web applications generally take 3 to 6 weeks.',
      },
      OWNERSHIP_FAQ,
      PRICING_FAQ,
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
      OWNERSHIP_FAQ,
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
