import { type, } from 'arktype'
import { NonEmptyString, } from '$lib/utils/arktype.ts'

export const sendMessageSchema = type({
  // FIXME: This is a workaround to fix the issue with the remote form
  // https://github.com/sveltejs/kit/issues/14802
  id: type.string,
  name: NonEmptyString,
  email: type.keywords.string.email,
  message: NonEmptyString,
},).onUndeclaredKey('reject',)
