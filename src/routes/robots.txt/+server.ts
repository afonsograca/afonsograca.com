import type { RequestHandler, } from '@sveltejs/kit'

export const GET: RequestHandler = async ({ url, },) => {
  const body = `# allow crawling everything by default
User-agent: *
Disallow:
Sitemap: ${url.origin}/sitemap.xml`
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain',
    },
  },)
}
