import { env, } from '$env/dynamic/private'
import { type Handle, redirect, } from '@sveltejs/kit'

export const handle: Handle = async ({ event, resolve, },) => {
  console.log('>>> handle', event.request.headers.get('host',),)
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
}
