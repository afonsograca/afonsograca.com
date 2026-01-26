import * as Sentry from '@sentry/sveltekit'
import type { HandleClientError, } from '@sveltejs/kit'
import { sentryDefaultSetup, } from '$lib/utils/sentry.ts'

Sentry.init({
  ...sentryDefaultSetup,
  enableLogs: true,
  tunnel: '/api/sentry',
},)

export const handleError: HandleClientError = (clientError,) => {
  console.error('>>> Client Error:', clientError.error, clientError.event,)
  Sentry.handleErrorWithSentry()
}
