import { env, } from '$env/dynamic/private'
import * as Sentry from '@sentry/sveltekit'
import { type Handle, type HandleServerError, redirect, } from '@sveltejs/kit'
import { sequence, } from '@sveltejs/kit/hooks'

export const handle: Handle = sequence(
  Sentry.sentryHandle(),
  async ({ event, resolve, },) => {
    const hostname = event.request.headers.get('host',)
    const blockedHosts = env.BLOCKED_HOSTS?.split(',',) ?? []
    const preferredHost = env.PREFERRED_HOST

    if (hostname && preferredHost && blockedHosts.some((blockedHost,) => hostname.includes(blockedHost,))) {
      const url = new URL(event.request.url,)
      url.host = preferredHost
      url.protocol = 'https:'
      redirect(301, url.toString(),)
    }

    const response = await resolve(event,)

    return response
  },
)

export const handleError: HandleServerError = (serverError,) => {
  console.error('>>> Server Error:', serverError.error, serverError.event,)
  Sentry.handleErrorWithSentry()
}
