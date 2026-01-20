import type { RequestHandler, } from '@sveltejs/kit'
import { projects as projectsCopy, } from '../../lib/copy/projects.ts'

export const GET: RequestHandler = async ({ url, },) => {
  const baseUrl = url.origin
  const pages = [
    '/',
    '/work',
    '/about',
    '/contact',
    '/cv',
    '/cv/simple',
    ...Object.values(projectsCopy,).map((project,) => `/work/projects/${project.slug}`),
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${
    pages.map((page,) =>
      `  <url>
    <loc>${baseUrl}${page}</loc>
  </url>`
    ).join('\n',)
  }
</urlset>`

  return new Response(sitemap.trim(), {
    headers: {
      'Content-Type': 'application/xml',
    },
  },)
}
