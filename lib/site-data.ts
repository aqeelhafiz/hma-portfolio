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
  /** Service name used in structured data (schema.org Service). */
  serviceName: string
  /** Search keywords this page is written for, first one is the primary keyword. */
  keywords: string[]
  /** Meta description, under ~160 characters */
  metaDescription: string
  eyebrow: string
  h1: string
  intro: string
  /** One plain line on what the AI actually does in this service. */
  aiDoes: string
  /** Optional price or timing line shown under the intro. */
  priceNote?: string
  /** Verified starting price in US dollars, used in structured data. Leave out if there is none. */
  priceFromUsd?: number
  /** Real client quotes for this service. */
  quotes: ClientQuote[]
  /**
   * Before-and-after case study. Left empty until there is a real
   * one to share; the section is hidden while this is null.
   */
  caseStudy: CaseStudy | null
  /** Optional list of example jobs this service can do (examples, not past projects). */
  examples?: string[]
  /** Heading for the examples list. */
  examplesTitle?: string
  /** Business types this service fits, each with one line on what it does for them. */
  businessTypes?: { name: string; text: string }[]
  /**
   * Longer explainer sections, plain paragraphs. No results or prices that are not real.
   * A paragraph may link to another page with [link text](/path).
   */
  details?: { title: string; paragraphs: string[] }[]
  /** One line per related service, shown beside its link. Keyed by slug. */
  relatedText?: Record<string, string>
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

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'ai-website-design',
    name: 'AI Website Design',
    metaTitle: 'Custom Website Design Firm | HMA Solutions',
    metaDescription:
      `Get a custom, mobile-friendly website from HMA Solutions. We build fast Next.js websites for founders and small businesses, starting at $${WEBSITE_FROM_USD}.`,
    serviceName: 'Custom website design and development',
    keywords: [
      'custom website design firm',
      'small business web design service',
      'affordable web design services',
      'custom website design and development',
      'custom Next.js websites',
      'AI website design',
    ],
    eyebrow: 'Website Design & Development',
    h1: 'Custom website design and development firm',
    intro:
      'HMA Solutions is a custom website design firm for founders, small businesses and brands. You get a custom website, not a template, built with Next.js, React and AI-assisted workflows. You work directly with Hafiz Muhammad Aqeel, the person who designs and codes it.',
    aiDoes:
      'AI speeds up the first drafts of layouts, copy and code. Every page is then designed for your brand, checked by hand and reviewed by you before it goes live.',
    priceNote: `${PRICE_LINE}. Advanced websites cost more.`,
    priceFromUsd: WEBSITE_FROM_USD,
    quotes: [CLIENT_QUOTES.waqas],
    // TODO(Hafiz): add a real before-and-after with numbers, e.g. a client's old site vs new site and
    // what changed (enquiries, speed, sales). Leave null until a client agrees you can share it.
    caseStudy: null,
    businessTypes: [
      { name: 'Clinics and dental practices', text: 'A clear site that shows your services, doctors and timings, with a quick way for patients to call, message or book.' },
      { name: 'Restaurants and cafes', text: 'Menu, location and opening hours that load fast on a phone, with a direct link to order or reserve.' },
      { name: 'Real estate agencies', text: 'Clean listing pages and an enquiry form, so buyers and tenants can reach you about a property in one tap.' },
      { name: 'Ecommerce and product brands', text: 'A brand site or landing page that matches your ads and sends visitors to your store with a clear offer.' },
      { name: 'Consultants and agencies', text: 'A site that explains what you do, shows your work and turns visitors into calls or WhatsApp chats.' },
      { name: 'Creators and studios', text: 'A portfolio with motion and personality, built to load quickly so your work is seen at its best.' },
    ],
    details: [
      {
        title: 'What makes it AI website design',
        paragraphs: [
          'AI is used to move faster on the parts that take the most time: first layout ideas, rough copy and the first version of the code. That saves days. It does not replace design. Every page is then designed for your brand in Figma, checked by hand and shown to you before anything goes live.',
          'This is different from an AI website builder, where a tool fills a template for you. Here you get a custom design and a real Next.js codebase that belongs to you. If you later want new pages, a shop or a [booking system](/ai-web-apps), the site can grow with you instead of being rebuilt.',
        ],
      },
      {
        title: 'Pricing and timing',
        paragraphs: [
          `A standard business website starts from $${WEBSITE_FROM_USD} and is live in ${WEBSITE_DELIVERY}. That covers a custom design, mobile and desktop versions, basic SEO setup and launch.`,
          'Advanced websites with more pages, custom features or integrations cost more and generally take 3 to 6 weeks. Before any work starts, you get a clear quote with milestones, so you know the price and the timeline up front.',
        ],
      },
      {
        title: 'Built to load fast and be found',
        paragraphs: [
          'Most visitors arrive on a phone, often from [an ad](/ai-video-ads) or a Google search. If the page is slow or hard to read, they leave. So each site is designed for mobile first, tested on real screen sizes and tuned for speed before launch.',
          'Every page also gets the SEO basics: clear titles and descriptions, a proper heading structure and structured data that helps Google understand your business. This gives your site a strong base. Ranking well over time also depends on your content, your reviews and links from other sites.',
        ],
      },
      {
        title: 'Working with clients abroad',
        paragraphs: [
          `HMA Solutions works with businesses worldwide, with a focus on the UAE, Saudi Arabia, the UK and the US. Reviews happen through shared Figma links, preview links and short video walk-throughs, so time zones do not slow the project down. You can message on WhatsApp or email at any stage and get a reply ${REPLY_TIME}.`,
        ],
      },
    ],
    relatedText: {
      'ai-web-apps': 'Need logins, dashboards or AI features? A web app can be built on the same code as your site.',
      'ai-video-ads': 'Ads that match your new site, so people who click see the same look and offer.',
    },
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
      'Contact form or WhatsApp button so visitors can reach you',
      'Launch with your domain connected',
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
        q: 'What is included in custom website design?',
        a: 'A custom design made in Figma, a Next.js and TypeScript codebase, mobile and desktop versions, basic SEO setup (titles, descriptions and structured data), a contact form or WhatsApp button, and launch with your domain connected.',
      },
      {
        q: 'How long does custom website development take?',
        a: `A standard website is live in ${WEBSITE_DELIVERY}. Advanced websites and web applications generally take 3 to 6 weeks.`,
      },
      {
        q: 'How much does a custom website cost?',
        a: `A standard website starts from $${WEBSITE_FROM_USD}. Advanced websites with more pages or custom features cost more, and you get a clear quote before work starts.`,
      },
      {
        q: 'Can you redesign my current website?',
        a: 'Yes. We first look at what your current site does well and what is holding it back, keep the content you want, and rebuild it with a new design and faster code.',
      },
      {
        q: 'What do you need from me to start?',
        a: 'Your logo, brand colours if you have them, photos, a few notes about your business and services, and links to two or three websites you like. If some of this is missing, we can work it out together in the first step.',
      },
      {
        q: 'Can I update the website after launch?',
        a: 'Yes. Small changes can be made for you after launch, and if you need to update pages often, a simple way to edit content can be planned into the build. We agree on this in the quote.',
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
    metaTitle: 'AI Ads Agency for Video & UGC Ads | HMA Solutions',
    metaDescription:
      'HMA Solutions creates AI commercials, UGC-style ads and product videos for ecommerce brands running campaigns on Meta, TikTok and other platforms.',
    serviceName: 'AI video ads and AI commercials',
    keywords: [
      'AI ads agency',
      'AI commercials',
      'AI UGC ads',
      'AI video production agency',
      'AI product videos',
      'AI video ads for ecommerce',
      'AI video production company',
    ],
    eyebrow: 'Product & UGC Commercials',
    h1: 'AI ads agency for video, UGC and product ads',
    intro:
      'HMA Solutions is an AI ads agency for ecommerce and product brands. It makes AI commercials, AI UGC ads, AI product videos and photorealistic CGI product visuals. Each ad is made for social media, with cuts for Reels, TikTok, Shorts and YouTube.',
    aiDoes:
      'AI generates the video shots and product visuals from your product and brief. I write the script and hook, pick the best shots, edit the ad and add the sound.',
    quotes: [CLIENT_QUOTES.james, CLIENT_QUOTES.emma],
    // TODO(Hafiz): add a real result from a client ad, e.g. old ad vs AI ad and the change in
    // views, click rate or sales. Leave null until a client agrees you can share it.
    caseStudy: null,
    examplesTitle: 'Types of ads we make',
    examples: [
      'UGC-style ads with a strong hook in the first seconds',
      'Product showcase videos with studio-style lighting',
      'Launch teasers for a new product or collection',
      'Lifestyle scenes that show the product in use',
      'CGI product reveals for websites and landing pages',
      'Several versions of one ad with different hooks, for testing',
    ],
    businessTypes: [
      { name: 'Skincare and beauty', text: 'Clean, close-up product shots and texture visuals that make the product feel premium.' },
      { name: 'Fashion and sneakers', text: 'Cinematic shots and fast cuts that fit the pace of Reels and TikTok.' },
      { name: 'Perfume and fragrance', text: 'Mood, light and motion to show a scent that a camera cannot capture.' },
      { name: 'Gadgets and home products', text: 'Clear shots of features and use, so viewers understand the product in seconds.' },
      { name: 'Food and drink', text: 'Bright, appetising product scenes for menus, launches and social ads.' },
      { name: 'Shopify and online stores', text: 'A steady supply of fresh creatives to test, without booking a shoot for each one.' },
    ],
    details: [
      {
        title: 'How an AI video ad is made',
        paragraphs: [
          'It starts with your product and your goal. We agree on who the ad is for, where it will run and what the viewer should do next. Then I write the script and the hook, because the first seconds decide whether people stop scrolling.',
          'AI tools generate the video shots and product visuals from your product photos and the brief. I pick the best shots, edit them into an ad, and add music, sound effects and text. Your own clips can be mixed in too. You review the cut and ask for changes before the final files are made. The same visuals can also be used on [your website](/ai-website-design).',
        ],
      },
      {
        title: 'Why testing more than one ad helps',
        paragraphs: [
          'It is hard to know in advance which hook or opening will work best for your audience. A film shoot makes testing expensive, because every new version means more filming.',
          'With AI, the same product and script can become several versions with a different hook, opening shot or ending. You can run them side by side and keep spending on the one that performs best on your own ad account.',
        ],
      },
      {
        title: 'Honest AI ads',
        paragraphs: [
          'The product in the ad has to look like the product your customers will receive, so the visuals are made from your real product photos. UGC-style ads are AI-generated and should not be presented as real customer reviews, and no fake testimonials or claims are added.',
          'Ad platforms like Meta and TikTok have their own rules for AI-made content. Each ad is made with those rules in mind.',
        ],
      },
      {
        title: 'Pricing and timing',
        paragraphs: [
          'AI ads are priced per project, based on how many ads and versions you need. You get a clear quote before work starts. A multi-ad campaign generally takes 3 to 6 weeks, depending on scope.',
        ],
      },
    ],
    relatedText: {
      'ai-website-design': 'A website or landing page that matches your ads, so clicks turn into sales.',
      'ai-automation': 'Automations that post your content on schedule and send you a weekly ad report.',
    },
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
        q: 'How are AI video ads created?',
        a: 'We agree on the product, audience, hook and platform in a brief. I write the script, AI tools generate the shots and product visuals from your product photos, and I edit the ad with music, sound effects and text. You review the cut before the final files are made.',
      },
      {
        q: 'Do AI commercials require traditional filming?',
        a: 'No. No film shoot is needed. The shots are generated with AI and CGI, then edited with sound design. If you already have real footage, it can be mixed in.',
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
      {
        q: 'What do you need from me?',
        a: 'Clear photos of your product from a few angles, your logo and brand colours, a link to your store or website, your offer, and any ads you like. The better the product photos, the closer the AI shots look to the real thing.',
      },
      {
        q: 'Can AI video ads run on Meta and TikTok?',
        a: 'Yes. You get versions sized for Instagram and Facebook Reels, TikTok, YouTube Shorts and YouTube, ready to upload to your ad accounts.',
      },
      {
        q: 'Can you add a voiceover or use my own footage?',
        a: 'Yes to both. A voiceover can be added along with music and sound effects, written to match the script and the hook. Your own clips can also be edited together with AI shots.',
      },
      INTERNATIONAL_FAQ,
    ],
    inquiryMessage: "Hi HMA, I'd like to discuss an AI ad campaign.",
    related: ['ai-website-design', 'ai-automation'],
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation',
    metaTitle: 'AI Automation Agency & AI Agents | HMA Solutions',
    metaDescription:
      'HMA Solutions builds custom AI agents and workflow automations that connect business tools, reduce manual work and streamline daily operations.',
    serviceName: 'AI workflow automation and custom AI agents',
    keywords: [
      'AI automation agency',
      'AI workflow automation',
      'custom AI agents',
      'business process automation',
      'AI automation services',
      'AI automation for small businesses',
    ],
    eyebrow: 'Creative Systems & Automations',
    h1: 'AI automation agency and AI agents for business',
    intro:
      'HMA Solutions is an AI automation agency that builds custom AI agents, AI workflow automations and AI content pipelines. The goal is simple: take repeated manual work off your team so you can produce more with the same people.',
    aiDoes:
      'AI handles the steps that need reading or writing, like sorting messages, drafting replies or summing up reports. The rest is regular automation that moves data between your tools.',
    quotes: [],
    // TODO(Hafiz): add a real automation you built, with the hours or steps it saves each week.
    // Leave null until a client agrees you can share it.
    caseStudy: null,
    // TODO(Hafiz): add a starting price for automations if you want one shown (e.g. priceNote: 'Automations from $___').
    examplesTitle: 'Examples of what can be automated',
    businessTypes: [
      { name: 'Clinics and service businesses', text: 'Booking confirmations, reminders and follow-ups sent on time, so fewer appointments are missed.' },
      { name: 'Ecommerce stores', text: 'Order updates, low-stock alerts and review requests that run without someone checking all day.' },
      { name: 'Agencies and freelancers', text: 'Client onboarding, weekly reports and invoice reminders handled the same way every time.' },
      { name: 'Real estate agencies', text: 'Every new enquiry saved, sorted and answered quickly, even outside office hours.' },
      { name: 'Brands that post a lot', text: 'A content pipeline that takes ideas from a sheet to scheduled posts and captions.' },
      { name: 'Small teams with busy inboxes', text: 'Messages sorted by topic, with replies drafted for the questions you get most.' },
    ],
    details: [
      {
        title: 'Where AI fits, and where it does not',
        paragraphs: [
          'Not every step needs AI. Moving a row from a form to a sheet, sending a reminder at a set time or posting at 4 PM are fixed rules, and regular automation does them reliably.',
          'AI is useful where a step needs reading or writing: understanding what a message is about, drafting a reply, summing up a report or writing a caption in your format. Anything that goes out to your customers can include a review step, so a person approves it until you trust the results.',
        ],
      },
      {
        title: 'Start with one workflow',
        paragraphs: [
          'The best first automation is a task your team repeats every day and already does the same way each time. We map it step by step, build it, and run it with your real data.',
          'Once it works and you can see the time it saves, we move to the next one. This keeps the cost low, shows value early and avoids building a large system nobody uses. If a workflow later needs its own screens and logins, it can grow into a [web app](/ai-web-apps).',
        ],
      },
      {
        title: 'Your tools, your data, your access',
        paragraphs: [
          'Automations are built around the tools you already use, such as Google Sheets, Gmail, WhatsApp, your CRM or your store. Before the build, we agree on exactly which tools the automation can read from and write to.',
          'Accounts stay in your name wherever possible, and you can remove access at any time. When the project is done, the workflows belong to you.',
        ],
      },
      {
        title: 'Pricing',
        paragraphs: [
          'Automations are priced per project, based on how many steps and tools are involved. After we map the work, you get a clear quote and a timeline before anything is built.',
        ],
      },
    ],
    relatedText: {
      'ai-web-apps': 'When a workflow needs its own screen, logins or dashboard, it can become a web app.',
      'ai-video-ads': 'Pair a content pipeline with AI ads, so new creatives go out on schedule.',
    },
    examples: [
      'New leads from your website or WhatsApp saved to a sheet or CRM, with a reply drafted',
      'Replies drafted for the questions customers ask most',
      'A weekly sales or ad report sent to your inbox',
      'Social posts published on schedule from a content sheet',
      'Payment and invoice reminders sent on time',
      'Product descriptions and ad captions written in your set format',
      'Booking confirmations and reminders sent to customers',
      'New orders sent to your team chat with the details they need',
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
        q: 'What does an AI automation agency do?',
        a: 'It finds the repeated manual work in a business and builds systems that do it automatically. HMA Solutions maps your workflow, builds custom AI agents and automations that connect your existing tools, tests them with your real data and supports them after launch.',
      },
      {
        q: 'How does AI workflow automation work?',
        a: 'It connects your tools so repeated steps run on their own, with AI used where a step involves reading, sorting or writing content.',
      },
      {
        q: 'Do I need to replace my current tools?',
        a: 'The work starts from the tools you already use. The automation is built to connect with them and tested with your real data.',
      },
      {
        q: 'What business processes can AI automate?',
        a: 'Repeated tasks that follow clear steps, like moving data between tools, sorting messages, preparing reports or producing content in a set format, are good places to start.',
      },
      {
        q: 'How long does an automation take to build?',
        a: 'It depends on how many tools and steps are involved. After we map the work, you get a timeline with the quote, and simple workflows can be live sooner than larger systems.',
      },
      {
        q: 'Will AI send messages to my customers on its own?',
        a: 'Only if you want it to. Many teams start with AI drafting the message and a person approving it, then let it send on its own once they trust it.',
      },
      {
        q: 'What happens if something breaks?',
        a: 'Each automation is tested with your real data before it goes live, and support after launch is included. If one of your tools changes, the workflow can be updated to match.',
      },
      {
        q: 'Do I need technical skills to use it?',
        a: 'No. Once it is live, your team gets a short walkthrough of how it works and what to do if something looks wrong.',
      },
      OWNERSHIP_FAQ,
      INTERNATIONAL_FAQ,
    ],
    inquiryMessage: "Hi HMA, I'd like to discuss a creative automation project.",
    related: ['ai-web-apps', 'ai-video-ads'],
  },
  {
    slug: 'ai-web-apps',
    name: 'AI Web Apps',
    metaTitle: 'AI Web App Development Services | HMA Solutions',
    metaDescription:
      'Build custom AI-powered web applications with HMA Solutions using Next.js, Node.js and Python for startups and growing businesses.',
    serviceName: 'AI web app development',
    keywords: [
      'AI web app development',
      'custom AI web applications',
      'AI application development',
      'Next.js web app development',
      'AI web app development services',
    ],
    eyebrow: 'AI-Powered Web Applications',
    h1: 'AI web app development services',
    intro:
      'HMA Solutions offers AI web app development for startups and growing businesses. It builds custom AI web applications with generative AI features and clean, modern interfaces. From first idea to launch, you work directly with the person who designs and builds your app.',
    aiDoes:
      'AI models like Claude or ChatGPT are connected to your app for features such as chat, writing, search or summaries. The app around them is designed and coded for your users.',
    quotes: [],
    // TODO(Hafiz): add a real web app you built, with what it does and one measured result.
    // Leave null until a client agrees you can share it.
    caseStudy: null,
    examplesTitle: 'Apps we can build',
    examples: [
      'A client portal where clients log in to see project status, files and invoices',
      'An internal dashboard that brings your sales, orders or leads into one screen',
      'An assistant that answers questions from your own documents and policies',
      'A quote or price calculator that turns a few answers into a ready estimate',
      'A booking or order system tailored to how your business works',
      'A content tool that drafts posts, emails or product copy in your brand voice',
    ],
    businessTypes: [
      { name: 'Agencies and studios', text: 'A client portal for briefs, approvals, files and progress, instead of long email threads.' },
      { name: 'Clinics and service businesses', text: 'Booking, patient or customer records and reminders in one simple system.' },
      { name: 'Real estate agencies', text: 'A listings and leads dashboard, with AI help writing property descriptions.' },
      { name: 'Ecommerce brands', text: 'Internal tools for orders, stock and customer questions that connect to your store.' },
      { name: 'Consultants and coaches', text: 'A members area or client space with resources, sessions and AI-assisted answers.' },
      { name: 'Founders with an AI idea', text: 'A first version of your product that real users can sign up for and try.' },
    ],
    details: [
      {
        title: 'Client portals and internal tools',
        paragraphs: [
          'Many businesses run on spreadsheets, email threads and WhatsApp groups. It works until the team grows, clients ask for updates every day and nobody can find the latest file.',
          'A web app gives that work one home. A client portal lets each client log in and see their own projects, documents and payments. An internal tool gives your team one screen for the jobs they do every day. AI features can then sit inside it, for example to summarise a long thread or answer a question from your documents.',
        ],
      },
      {
        title: 'How the AI features work',
        paragraphs: [
          'The app connects to AI models like Claude or ChatGPT through their official APIs. The AI only sees the data a feature needs, and the screens, logins and rules around it are designed and coded for your users.',
          'AI providers charge by usage, so we estimate those running costs with you before launch. That way there are no surprises once real users start using the app.',
        ],
      },
      {
        title: 'Start with a first version',
        paragraphs: [
          'The fastest way to a useful app is a focused first version: the few features your users need most, built well. You get preview links along the way, so you can try it and give feedback while it is being built.',
          'Once the first version is live and in use, new features are added based on what your users actually do, not on guesses made at the start. Repeated jobs around the app, like reminders or reports, can be handled by [automations](/ai-automation).',
        ],
      },
      {
        title: 'Pricing and timing',
        paragraphs: [
          'Web apps are priced per project, based on the features in the first version. You get a clear quote with milestones before work starts. Custom web applications generally take 3 to 6 weeks, depending on scope.',
        ],
      },
    ],
    relatedText: {
      'ai-website-design': 'A marketing website for your app or business, built on the same code.',
      'ai-automation': 'Automations that move data in and out of your app and send the reminders for you.',
    },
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
        q: 'Can AI features be integrated into existing software?',
        a: 'Yes. Adding AI features to an existing internal tool or client portal is one of the things this service covers. We first agree on the problem, the users and the features.',
      },
      {
        q: 'What technologies are used for AI web apps?',
        a: 'Next.js, React and TypeScript for the app, Node.js and Python on the server, and AI models like Claude or ChatGPT through their official APIs. These are web apps that run in the browser, not native mobile apps.',
      },
      {
        q: 'How long does an AI web app take?',
        a: 'Custom web applications generally take 3 to 6 weeks, depending on scope.',
      },
      {
        q: 'Can users log in and have their own accounts?',
        a: 'Yes. Logins, user roles and separate spaces for each client can be built in, so every user sees only what they should.',
      },
      {
        q: 'What does it cost to run the AI features?',
        a: 'AI providers like Anthropic and OpenAI charge by usage. The cost depends on how often the feature is used, and we estimate it with you before launch.',
      },
      {
        q: 'Is my data safe?',
        a: 'The app is built so each feature only reads the data it needs, and access is limited by user role. We agree on where your data is stored before the build starts.',
      },
      {
        q: 'Can you keep improving the app after launch?',
        a: 'Yes. Deployment and launch support are included, and new features can be added as your users grow. We agree on ongoing support in the quote.',
      },
      {
        q: 'How much does a custom AI web application cost?',
        a: 'Web apps are priced per project, based on the features in the first version. You get a clear quote with milestones before work starts. AI providers also charge by usage, and we estimate those running costs with you before launch.',
      },
      OWNERSHIP_FAQ,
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
