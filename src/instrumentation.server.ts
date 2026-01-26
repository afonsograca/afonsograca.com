import { sentryDefaultSetup, } from '$lib/utils/sentry.ts'
import * as Sentry from '@sentry/sveltekit'

Sentry.init({
  ...sentryDefaultSetup,
},)
