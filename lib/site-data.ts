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
    metaTitle: 'AI Website Design & Development | HMA Solutions',
    metaDescription:
      'Custom, fast websites designed and built with Next.js, React and AI workflows. HMA Solutions works with founders and brands worldwide.',
    eyebrow: 'Website Design & Development',
    h1: 'AI website design and development',
    intro:
      'HMA Solutions designs and builds custom, high-performance websites for founders and brands. Every site is built with Next.js, React and AI-assisted workflows, and you work directly with Hafiz Muhammad Aqeel, the person who designs and codes it.',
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
    metaTitle: 'AI Video Ads & Product Commercials | HMA Solutions',
    metaDescription:
      'AI product commercials, UGC-style video ads and CGI product visuals, delivered in 4K with 9:16 and 16:9 versions for social media.',
    eyebrow: 'Product & UGC Commercials',
    h1: 'AI video ads and product commercials',
    intro:
      'HMA Solutions makes AI-generated product commercials, UGC-style video ads and photorealistic CGI product visuals for brands that sell online. Each ad is made for social media, with cuts for Reels, TikTok, Shorts and YouTube.',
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
    metaTitle: 'AI Automation & AI Agents for Business | HMA Solutions',
    metaDescription:
      'Custom AI agents, workflow automations and AI content pipelines that remove manual work and help your team produce more.',
    eyebrow: 'Creative Systems & Automations',
    h1: 'AI automation and AI agents for business',
    intro:
      'HMA Solutions builds custom AI agents, workflow automations and AI content pipelines. The goal is simple: take repeated manual work off your team so you can produce more with the same people.',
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
    metaTitle: 'AI Web App Development | HMA Solutions',
    metaDescription:
      'Full-stack web applications with generative AI features and clean, modern interfaces, built with Next.js, Node.js and Python.',
    eyebrow: 'AI-Powered Web Applications',
    h1: 'AI web app development',
    intro:
      'HMA Solutions builds full-stack web applications with generative AI features and clean, modern interfaces. From first idea to launch, you work directly with the person who designs and builds your app.',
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
