import type { PageServerLoad, } from './$types'
import { typedSearchParams, } from './searchParams.ts'

export const load: PageServerLoad = ({ url, },) => {
  return {
    ...typedSearchParams(url.searchParams,),
  }
}
