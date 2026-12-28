/* ============================================================
   BLOG POSTS
   Add a post by adding an object to POSTS. While POSTS is empty
   the /blog page shows a short "coming soon" note and is hidden
   from Google (noindex), so an empty blog never gets indexed.

   When you publish the first post:
   1. Add it below.
   2. Add https://www.hma.solutions/blog and the post's URL to
      public/sitemap.xml.
   3. Add a "Blog" link to the footer if you want one.
   ============================================================ */

export type BlogPost = {
  /** URL part: /blog/<slug>. Lowercase words joined by dashes. */
  slug: string
  /** <title> tag and page heading. */
  title: string
  /** Meta description, under ~160 characters. */
  description: string
  /** Publish date as YYYY-MM-DD. */
  date: string
  /** The post, one string per paragraph. Start a string with "## " for a subheading. */
  body: string[]
}

export const POSTS: BlogPost[] = [
  // Example, remove the comment marks to publish:
  // {
  //   slug: 'website-and-video-ads-one-studio',
  //   title: 'Why your website and your video ads should come from one studio',
  //   description: 'How matching your site and your ads helps more visitors turn into customers.',
  //   date: '2027-01-05',
  //   body: ['First paragraph...', '## A subheading', 'Next paragraph...'],
  // },
]

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug)
}
