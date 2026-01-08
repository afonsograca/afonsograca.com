import { typedParamFromUrl, } from '$lib/utils/typedSearchParams.ts'

const modes = ['prose', 'bullets', 'pins',] as const
export type Mode = (typeof modes)[number]
const DEFAULT_MODE: Mode = 'prose'
export const MODE_SEARCH_PARAM = 'mode'

const lengths = ['short', 'medium', 'long',] as const
export type Length = (typeof lengths)[number]
const DEFAULT_LENGTH: Length = 'medium'
export const LENGTH_SEARCH_PARAM = 'length'

interface SearchParams {
  mode: Mode
  length: Length
}

export const typedSearchParams = (searchParams: URLSearchParams,): SearchParams => {
  return {
    mode: typedParamFromUrl(searchParams, modes, DEFAULT_MODE, MODE_SEARCH_PARAM,),
    length: typedParamFromUrl(searchParams, lengths, DEFAULT_LENGTH, LENGTH_SEARCH_PARAM,),
  }
}
