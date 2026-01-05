import type { Component, Snippet, } from 'svelte'
import type { ClassValue, HTMLAttributes, SvelteHTMLElements, } from 'svelte/elements'
import { cva, type VariantProps, } from '../../styles/cva.ts'
import { Typography, } from '../../styles/Typography.ts'
import type { InteractionMode, } from '../../utils/types.ts'

export const style = cva(
  {
    base: [
      'flex cursor-pointer flex-row items-stretch gap-1 rounded-lg px-3',
      Typography({
        type: 'body',
        color: 'primary',
      },),
    ],
    variants: {
      size: {
        default: 'py-1.5',
        slim: 'py-0.5',
      },
      border: {
        default:
          'border border-border hover:not-focus-within:border-foreground-primary/50 focus-within:border-foreground-primary',
        error: 'border border-red',
        disabled: 'border-none border-border-primary-disabled',
        borderless: '',
      },
      background: {
        unstyled: '',
        default: [
          'bg-background',
          'hover:not-focus-within:bg-background/98',
          'focus-within:bg-background/96',
        ],
        error:
          'bg-background-error hover:not-focus-within:bg-background-error-hover focus-within:bg-background-error-active',
        disabled: 'cursor-default bg-surface-primary-disabled',
        readonly: 'bg-surface-primary-disabled text-foreground-primary',
      },
    },
    defaultVariants: {
      size: 'default',
      border: 'default',
      background: 'default',
    },
  },
)
type StyleProps = VariantProps<typeof style>
type Icon = Component<SvelteHTMLElements['svg']>

export interface FieldTypeProps extends StyleProps, HTMLAttributes<HTMLDivElement> {
  mode?: InteractionMode
  value?: string | undefined
  label?: string | undefined
  helpText?: string
  error?: string | boolean | undefined
  prefix?: string
  id?: string
  LeftIcon?: Icon
  labelAccessory?: Snippet
  bottomAccessory?: Snippet
  showErrors?: boolean
  onChange?: (event: Event,) => void
  onClick?: (event: MouseEvent,) => void
  clearButton?: boolean
  onClearButtonClick?: () => void
  children?: Snippet
  containerClass?: ClassValue | undefined
}

export class FieldTypeState {
  mode: InteractionMode
  id: string

  constructor(mode?: InteractionMode, id?: string,) {
    this.mode = $state(mode ?? 'interactive',)
    this.id = $state(id ?? crypto.randomUUID(),)
  }
}
