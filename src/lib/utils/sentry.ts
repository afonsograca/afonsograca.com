import type { NodeOptions, } from '@sentry/sveltekit'

export const sentryHost = 'o4510776479449088.ingest.de.sentry.io'
export const sentryProjectId = '4510776821022800'
export const sentryDefaultSetup: NodeOptions = {
  dsn: `https://5e3ecbaad13a605a04913ee68d941b6f@${sentryHost}/${sentryProjectId}`,
  tracesSampleRate: 1.0,
  sendDefaultPii: false,
}
