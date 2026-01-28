import type { Icon, } from '$lib/utils/types.ts'
import type { SvelteHTMLElements, } from 'svelte/elements'
import type { TransitionConfig, } from 'svelte/transition'

type Value = string | boolean
export interface Option<T extends Value = boolean,> {
  value: T
  Icon?: Icon
  accentColor?: string
}
export type Options<T extends Value = boolean,> = [
  Option<T>,
  Option<T>,
  ...Option<T>[],
]

export interface Props<T extends Value = boolean,> extends Pick<SvelteHTMLElements['div'], 'class' | 'style'> {
  options?: Options<T>
  name?: string
  value?: Option<T>
  onChange?: (value: Option<T>,) => void
  transition?: (node: Element, params?: object,) => TransitionConfig
}
