import { query, } from '$app/server'
import { copy, } from '$lib/copy/cv.ts'

export const cvRemote = query(() => {
  return copy
},)
