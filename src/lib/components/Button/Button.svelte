<script module lang="ts">
  const buttonSizes = {
    size: {
      small: '',
      medium: '',
      large: '',
    },
  }

  const textType = (variant?: string, size?: string,): TypographyProps['type'] => {
    if (variant === 'navigation') return 'navigation'
    if (size === 'large') return 'buttonLarge'
    return 'button'
  }

  const style = cva(
    {
      base: 'relative active:not-disabled:translate-y-px cursor-pointer  disabled:cursor-auto',
      variants: {
        ...buttonSizes,
        inline: {
          true: 'inline-block',
          false: '',
        },
        hasAdjacentIcon: {
          true: null,
          false: null,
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
          primary: [
            'bg-black bg-linear-to-t from-white-l2/15 to-35% text-white shadow-colored-button',
            'hover:not-disabled:bg-button-primary-hover',
            'active:not-disabled:bg-button-primary-active active:enabled:shadow-colored-button-active',
            'disabled:bg-button-primary-disabled',
          ],
          secondary:
            'bg-button-secondary text-button-primary shadow-secondary-button hover:not-disabled:bg-button-secondary-hover hover:not-disabled:shadow-secondary-button-hover active:not-disabled:bg-button-secondary-active active:not-disabled:shadow-secondary-button-active disabled:text-button-primary-disabled disabled:shadow-button-primary-disabled',
          tertiary: [
            'bg-transparent',
            'active:not-disabled:shadow-tertiary-inline-button-active-light dark:active:not-disabled:shadow-tertiary-inline-button-active-dark',
          ],
          'tertiary-dark':
            'bg-button-tertiary text-button-primary hover:not-disabled:bg-button-tertiary-hover/10 active:not-disabled:bg-button-tertiary-active/15 active:not-disabled:shadow-secondary-button-active  disabled:text-button-primary-disabled',
          success:
            'bg-button-success text-white-l1 shadow-colored-button hover:not-disabled:bg-button-success-hover active:not-disabled:bg-button-success-active active:not-disabled:shadow-colored-button-active disabled:bg-button-success-disabled',
          destructive:
            'bg-button-destructive text-white-l1 shadow-colored-button hover:not-disabled:bg-button-destructive-hover active:not-disabled:bg-button-destructive-active active:not-disabled:shadow-colored-button-active disabled:bg-button-destructive-disabled',
          navigation: [
            'sm:px-6 py-2 relative text-center sm:rounded-full',
            'sm:hover:bg-border/50 sm:hover:rounded-full',
            "sm:hover:before:content-[''] sm:hover:before:absolute sm:hover:before:pointer-events-none sm:hover:before:inset-0 sm:hover:before:rounded-full sm:hover:before:shadow-chamfered-light dark:sm:hover:before:shadow-chamfered-dark sm:hover:before:mix-blend-luminosity",
            "sm:active:bg-surface sm:active:before:content-[''] sm:active:before:absolute sm:active:before:pointer-events-none sm:active:before:inset-0 sm:active:before:rounded-full sm:active:before:shadow-concave-light dark:sm:active:before:shadow-concave-dark sm:active:before:mix-blend-luminosity sm:active:before:z-10",
            'sm:aria-[current=page]:bg-border sm:aria-[current=page]:rounded-full',
            "sm:aria-[current=page]:before:content-[''] sm:aria-[current=page]:before:absolute sm:aria-[current=page]:before:pointer-events-none sm:aria-[current=page]:before:inset-0 sm:aria-[current=page]:before:rounded-full sm:aria-[current=page]:before:shadow-concave-light dark:sm:aria-[current=page]:before:shadow-concave-dark sm:aria-[current=page]:before:mix-blend-luminosity sm:aria-[current=page]:before:z-10",
          ],
        },
      },
      compoundVariants: [
        {
          iconOnly: false,
          inline: false,
          size: 'small',
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'px-[8px] py-[4px]',
        },
        {
          iconOnly: false,
          inline: false,
          size: ['medium', 'large',],
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'px-[12px] py-[6px]',
        },
        {
          iconOnly: true,
          inline: false,
          size: 'small',
          variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
          class: 'p-[2px]',
        },
        {
          iconOnly: true,
          size: 'medium',
          inline: false,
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
          inline: false,
          variant: 'tertiary',
          class: [
            'bg-transparent text-foreground-primary',
            'hover:not-disabled:bg-grey-l2 dark:hover:not-disabled:bg-grey-d3',
            'active:not-disabled:bg-grey-l1 dark:active:not-disabled:bg-black-l1',
            'disabled:text-grey',
          ],
        },
        {
          inline: true,
          variant: 'tertiary',
          class: [
            'text-button-tertiary',
            'hover:not-disabled:text-button-tertiary-hover',
            'active:not-disabled:text-button-tertiary-active',
            'disabled:text-button-tertiary-disabled',
          ],
        },
        {
          inline: true,
          hasAdjacentIcon: true,
          class: 'align-middle',
        },
        {
          inline: true,
          hasAdjacentIcon: false,
          class: 'align-baseline',
        },
        // {
        //   inline: true,
        //   iconOnly: false,
        //   size: 'small',
        //   variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
        //   class: 'mx-[-8px]',
        // },
        // {
        //   inline: true,
        //   iconOnly: false,
        //   size: ['medium', 'large',],
        //   variant: ['primary', 'secondary', 'tertiary', 'tertiary-dark', 'success', 'destructive',],
        //   class: 'mx-[-12px]',
        // },
      ],
      defaultVariants: {
        size: 'medium',
        iconOnly: false,
        inline: false,
        rounded: 'default',
        hasAdjacentIcon: false,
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
      inline: {
        true: 'translate-y-[0.15em]',
        false: '',
      },
    },
    compoundVariants: [
      {
        position: 'left',
        inline: false,
        size: 'small',
        class: 'ml-[-4px]',
      },
      {
        position: 'left',
        inline: false,
        size: ['medium', 'large',],
        class: 'ml-[-6px]',
      },
      {
        position: 'right',
        inline: false,
        size: 'small',
        class: 'mr-[-4px]',
      },
      {
        position: 'right',
        inline: false,
        size: ['medium', 'large',],
        class: 'mr-[-6px]',
      },
    ],
    defaultVariants: {
      size: 'medium',
      inline: false,
    },
  },)

  const contentsStyle = cva({
    variants: {
      style: {
        default: 'flex-row gap-0.5',
        headless: '',
      },
      display: {
        inline: 'inline-flex',
        flex: 'flex items-center justify-center-safe',
      },
      hasAdjacentIcon: {
        true: 'items-end-safe',
        false: 'items-baseline',
      },
      defaultVariants: {
        style: 'default',
        display: 'flex',
        hasAdjacentIcon: false,
      },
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
    ariaCurrent?: boolean | 'page' | 'step' | 'location' | 'date' | 'time' | null
  }

  interface ButtonProps
    extends
      BaseProps,
      Partial<Omit<HTMLButtonElement, 'children' | 'onclick' | 'title' | 'ariaExpanded' | 'ariaCurrent'>>
  {
    href?: never
    download?: never
  }
  export interface LinkProps
    extends
      BaseProps,
      Partial<Omit<HTMLAnchorElement, 'children' | 'onclick' | 'type' | 'title' | 'ariaExpanded' | 'ariaCurrent'>>
  {
    type?: never
  }
</script>

<script lang="ts">
  import ProgressIndicator from '$lib/components/ProgressIndicator/ProgressIndicator.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { cva, cx, type VariantProps, } from '$lib/styles/cva'
  import type { TypographyProps, } from '$lib/styles/Typography'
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
    ariaCurrent = undefined,
    ...props
  }: Props = $props()

  const element = props.href ? 'a' : 'button'
  const contentsElement = $derived(inline ? 'span' : 'div',)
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
      hasAdjacentIcon: !!LeftIcon || !!RightIcon,
      iconOnly: Icon ? true : false,
      rounded,
      class: props.class,
    },),
  )}
  title={tooltip}
  {...target}
  aria-expanded={ariaExpanded}
  aria-current={ariaCurrent}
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
    <svelte:element
      this={contentsElement}
      class={contentsStyle({
        style: variant !== 'headless' ? 'default' : 'headless',
        display: inline ? 'inline' : 'flex',
        hasAdjacentIcon: !!LeftIcon || !!RightIcon,
      },)}
      class:invisible={loading}
    >
      {#if       LeftIcon}
        <LeftIcon class={iconStyling({ position: 'left', size, inline, },)}></LeftIcon>
      {/if}
      <Text
        type={textType(variant, size,)}
        color="unstyled"
      >
        {@render         props.children?.()}
      </Text>
      {#if       RightIcon}
        <RightIcon class={iconStyling({ position: 'right', size, inline, },)}></RightIcon>
      {/if}
    </svelte:element>
  {/if}
</svelte:element>
