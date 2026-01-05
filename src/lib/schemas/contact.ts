import { type, } from 'arktype'
import { NonEmptyString, } from '$lib/utils/arktype.ts'

export const sendMessageSchema = type({
  name: NonEmptyString,
  email: type.keywords.string.email,
  message: NonEmptyString,
},).onUndeclaredKey('reject',)
