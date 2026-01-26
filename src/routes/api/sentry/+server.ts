import { sentryHost, sentryProjectId, } from '$lib/utils/sentry.ts'
import type { RequestHandler, } from './$types'

export const POST: RequestHandler = async ({ request, },) => {
  const envelope = await request.text()
  const [header,] = envelope.split('\n',)
  const { dsn, } = JSON.parse(header,)
  const url = new URL(dsn,)

  if (url.hostname !== sentryHost) {
    return new Response('Invalid DSN', { status: 400, },)
  }

  const projectId = url.pathname.slice(1,)
  if (projectId !== sentryProjectId) {
    return new Response('Invalid Project ID', { status: 400, },)
  }

  const upstreamUrl = `https://${sentryHost}/api/${sentryProjectId}/envelope/`
  return fetch(upstreamUrl, {
    method: 'POST',
    body: envelope,
    headers: {
      'Content-Type': 'application/x-sentry-envelope',
    },
  },)
}
