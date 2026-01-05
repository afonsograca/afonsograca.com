import { type, } from 'arktype'

export const NonEmptyString = type.string.atLeastLength(1,)
