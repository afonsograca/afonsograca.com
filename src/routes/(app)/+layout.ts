import { asset, } from '$app/paths'
import type { SEO, } from '$lib/schemas/seo.ts'
import type { LayoutLoad, } from './$types'

export const load: LayoutLoad = ({ url, },) => {
  const { pathname, } = url
  let title, description = ''
  if (pathname === '/work') {
    title = 'Work | Afonso Graça'
    description =
      'Open source libraries, product features, and conference talks by Afonso Graça—iOS developer and UX advocate.'
  } else if (pathname === '/about') {
    title = 'About | Afonso Graça'
    description =
      'Co-founder of OnePlusOne, iOS developer and UX advocate with experience at Shopify. Focused on accessibility and design systems.'
  } else if (pathname === '/contact') {
    title = 'Contact | Afonso Graça'
    description = 'Get in touch with Afonso Graça for collaboration, speaking opportunities, or just to say hi.'
  } else {
    title = 'Afonso Graça | iOS Developer & UX Advocate'
    description = 'iOS developer and UX advocate focused on accessibility and design systems. Co-founder of OnePlusOne.'
  }
  const seo: SEO = {
    title,
    description,
    image: asset('/images/seo.png',),
    twitterCard: 'summary_large_image',
  }
  return {
    seo,
  }
}
