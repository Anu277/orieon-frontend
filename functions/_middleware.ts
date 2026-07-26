// Cloudflare Pages edge middleware.
// This SPA serves the same index.html for every route, so the static
// canonical/og:url/title tags baked into the HTML always point at "/".
// Googlebot reads the canonical from the raw (pre-JS) HTML first, so a
// client-side fix alone isn't enough — rewrite it here before it leaves the edge.

const PAGE_TITLES: Record<string, string> = {
  '/': 'Orieon - Offline AI Video Player | Real-Time Transcription & Translation',
  '/about': 'About - Orieon',
  '/downloads': 'Download - Orieon',
  '/contact': 'Contact Us - Orieon',
  '/privacy': 'Privacy Policy - Orieon',
  '/terms': 'Terms of Service - Orieon',
  '/refund': 'Refund Policy - Orieon',
  '/eula': 'EULA - Orieon',
  '/license': 'Licenses - Orieon',
  '/help': 'Help Center - Orieon',
  '/support': 'Help Center - Orieon',
  '/changelog': 'Changelog - Orieon',
  '/how-to-use': 'How to Use - Orieon',
}

class AttributeRewriter {
  constructor(private attribute: string, private value: string) {}
  element(element: Element) {
    element.setAttribute(this.attribute, this.value)
  }
}

class TextRewriter {
  constructor(private value: string) {}
  element(element: Element) {
    element.setInnerContent(this.value)
  }
}

export const onRequest: PagesFunction = async (context) => {
  const response = await context.next()

  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('text/html')) return response

  const url = new URL(context.request.url)
  const pathname = url.pathname === '' ? '/' : url.pathname.replace(/\/$/, '') || '/'
  const canonicalUrl = `https://orieon.in${pathname === '/' ? '/' : pathname}`
  const title = PAGE_TITLES[pathname]

  let rewriter = new HTMLRewriter()
    .on('link[rel="canonical"]', new AttributeRewriter('href', canonicalUrl))
    .on('meta[property="og:url"]', new AttributeRewriter('content', canonicalUrl))
    .on('meta[name="twitter:url"]', new AttributeRewriter('content', canonicalUrl))

  if (title) {
    rewriter = rewriter
      .on('title', new TextRewriter(title))
      .on('meta[name="title"]', new AttributeRewriter('content', title))
      .on('meta[property="og:title"]', new AttributeRewriter('content', title))
      .on('meta[name="twitter:title"]', new AttributeRewriter('content', title))
  }

  return rewriter.transform(response)
}
