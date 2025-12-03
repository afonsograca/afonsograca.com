<script module lang="ts">
  const buttonSizes = {
    size: {
      small: '',
      medium: '',
      large: '',
    },
  }

  const style = cva(
    {
      base: 'relative active:not-disabled:translate-y-px cursor-pointer  disabled:cursor-auto',
      variants: {
        ...buttonSizes,
        inline: {
          true: '',
          false: '',
        },
        iconOnly: {
          true: '',
          false: '',
        },
        rounded: {
          default: 'rounded',
          extra: 'rounded-lg',
        },
        variant: {
          headless: null,
          primary:
            'bg-button-primary bg-linear-to-t from-white-l2/15 to-35% text-white-l1 shadow-colored-button  hover:not-disabled:bg-button-primary-hover active:not-disabled:bg-button-primary-active enabled:active:shadow-colored-button-active disabled:bg-button-primary-disabled',
          secondary:
            'bg-button-secondary text-button-primary shadow-secondary-button hover:not-disabled:bg-button-secondary-hover hover:not-disabled:shadow-secondary-button-hover active:not-disabled:bg-button-secondary-active active:not-disabled:shadow-secondary-button-active disabled:text-button-primary-disabled disabled:shadow-button-primary-disabled',
          tertiary:
            'bg-button-tertiary text-button-primary hover:not-disabled:bg-button-tertiary-hover active:not-disabled:bg-button-tertiary-active active:not-disabled:shadow-secondary-button-active  disabled:text-button-primary-disabled',
          'tertiary-dark':
            'bg-button-tertiary text-button-primary hover:not-disabled:bg-button-tertiary-hover/10 active:not-disabled:bg-button-tertiary-active/15 active:not-disabled:shadow-secondary-button-active  disabled:text-button-primary-disabled',
          success:
            'bg-button-success text-white-l1 shadow-colored-button hover:not-disabled:bg-button-success-hover active:not-disabled:bg-button-success-active active:not-disabled:shadow-colored-button-active disabled:bg-button-success-disabled',
          destructive:
            'bg-button-destructive text-white-l1 shadow-colored-button hover:not-disabled:bg-button-destructive-hover active:not-disabled:bg-button-destructive-active active:not-disabled:shadow-colored-button-active disabled:bg-button-destructive-disabled',
        },
      },
      compoundVariants: [
        {
          iconOnly: false,
          size: 'small',
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'px-[8px] py-[4px]',
        },
        {
          iconOnly: false,
          size: ['medium', 'large',],
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'px-[12px] py-[6px]',
        },
        {
          iconOnly: true,
          size: 'small',
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'p-[2px]',
        },
        {
          iconOnly: true,
          size: 'medium',
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'p-[4px]',
        },
        {
          iconOnly: true,
          size: 'large',
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'p-[6px]',
        },
        {
          inline: true,
          iconOnly: false,
          size: 'small',
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'mx-[-8px]',
        },
        {
          inline: true,
          iconOnly: false,
          size: ['medium', 'large',],
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'mx-[-12px]',
        },
      ],
      defaultVariants: {
        size: 'medium',
        iconOnly: false,
        inline: false,
        rounded: 'default',
      },
    },
  )
  const iconStyling = cva({
    base: 'size-5',
    variants: {
      ...buttonSizes,
      position: {
        left: '',
        right: '',
      },
    },
    compoundVariants: [
      {
        position: 'left',
        size: 'small',
        class: 'ml-[-4px]',
      },
      {
        position: 'left',
        size: ['medium', 'large',],
        class: 'ml-[-6px]',
      },
      {
        position: 'right',
        size: 'small',
        class: 'mr-[-4px]',
      },
      {
        position: 'right',
        size: ['medium', 'large',],
        class: 'mr-[-6px]',
      },
    ],
    defaultVariants: {
      size: 'medium',
    },
  },)

  type StyleProps = VariantProps<typeof style>

  export interface ButtonStyle
    extends HTMLButtonElement, Omit<StyleProps, 'variant'>, Required<Pick<StyleProps, 'variant'>>
  {
  }

  interface BaseProps extends Pick<SvelteHTMLElements['div'], 'class'>, StyleProps {
    loading?: boolean
    onclick?: (event: MouseEvent,) => void
    children?: Snippet
    Icon?: Component<SvelteHTMLElements['svg']>
    LeftIcon?: Component<SvelteHTMLElements['svg']>
    RightIcon?: Component<SvelteHTMLElements['svg']>
    tooltip?: string | undefined
    loadingTooltip?: string | undefined
    openInNewTab?: boolean
    ariaExpanded?: boolean
  }

  interface ButtonProps
    extends BaseProps, Partial<Omit<HTMLButtonElement, 'children' | 'onclick' | 'title' | 'ariaExpanded'>>
  {
    href?: never
    download?: never
  }
  interface LinkProps
    extends BaseProps, Partial<Omit<HTMLAnchorElement, 'children' | 'onclick' | 'type' | 'title' | 'ariaExpanded'>>
  {
    type?: never
  }
</script>

<script lang="ts">
  import ProgressIndicator from '$lib/components/ProgressIndicator/ProgressIndicator.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { cva, cx, type VariantProps, } from '$lib/styles/cva'
  import type { Component, Snippet, } from 'svelte'
  import type { SvelteHTMLElements, } from 'svelte/elements'

  type Props = ButtonProps | LinkProps
  let {
    variant,
    type = 'submit',
    size = 'medium',
    inline = false,
    loading = false,
    rounded = 'default',
    Icon,
    LeftIcon,
    RightIcon,
    onclick,
    tooltip = undefined,
    loadingTooltip = undefined,
    openInNewTab = false,
    ariaExpanded = undefined,
    ...props
  }: Props = $props()

  const element = props.href ? 'a' : 'button'
  const role = props.role ?? (props.href ? 'link' : 'button')
  const htmlProps = props as unknown as SvelteHTMLElements[typeof element]
  let DisplayIcon = $derived(loading ? ProgressIndicator : Icon,)
  let target = $derived(openInNewTab ? { target: '_blank', rel: 'noopener noreferrer', } : {},)
</script>

<svelte:element
  this={element}
  {...htmlProps}
  {role}
  {onclick}
  {type}
  class={cx(
    style({
      variant,
      size,
      inline,
      iconOnly: Icon ? true : false,
      rounded,
      class: props.class,
    },),
  )}
  title={tooltip}
  {...target}
  aria-expanded={ariaExpanded}
>
  {#if     Icon}
    <DisplayIcon class="pointer-events-none size-5" tooltip={loadingTooltip}></DisplayIcon>
  {:else}
    {#if     loading}
      <ProgressIndicator
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        tooltip={loadingTooltip}
      />
    {/if}
    <div
      class={variant !== 'headless' ? 'flex flex-row items-center justify-center-safe gap-0.5' : ''}
      class:invisible={loading}
    >
      {#if       LeftIcon}
        <LeftIcon class={iconStyling({ position: 'left', size, },)}></LeftIcon>
      {/if}
      <Text
        type={size === 'large' ? 'largeButton' : 'button'}
        color="unstyled"
        class=""
      >
        {@render         props.children?.()}
      </Text>
      {#if       RightIcon}
        <RightIcon class={iconStyling({ position: 'right', size, },)}></RightIcon>
      {/if}
    </div>
  {/if}
</svelte:element>
