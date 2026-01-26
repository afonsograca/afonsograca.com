import type { RequestHandler, } from './$types'

export const GET: RequestHandler = async () => {
  return new Response('ok', {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  },)
}
