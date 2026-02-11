import { dev, } from '$app/environment'
import { env, } from '$env/dynamic/public'
import type { NodeOptions, } from '@sentry/sveltekit'

export const sentryHost = 'o4510776479449088.ingest.de.sentry.io'
export const sentryProjectId = '4510776821022800'
export const sentryDefaultSetup: NodeOptions = {
  dsn: `https://${env.PUBLIC_SENTRY_KEY}@${sentryHost}/${sentryProjectId}`,
  tracesSampleRate: 1.0,
  sendDefaultPii: false,
  environment: dev ? 'development' : 'production',
  enabled: !dev,
}
