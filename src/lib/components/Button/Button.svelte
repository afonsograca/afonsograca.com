<script module lang="ts">
  const buttonSizes = {
    size: {
      small: '',
      medium: '',
      large: '',
    },
  }

  const textType = (
    variant?: string,
    size?: string
  ): TypographyProps['type'] => {
    if (variant === 'navigation') return 'navigation'
    if (size === 'large') return 'buttonLarge'
    return 'button'
  }

  const style = cva({
    base: 'relative active:not-disabled:translate-y-px cursor-pointer  disabled:cursor-auto rounded-lg',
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
      variant: {
        headless: null,
        primary: [
          'not-disabled:bg-black-l1 not-disabled:bg-linear-to-b from-black-l1/0 to-white-l1/15 from-60% to-100% text-white not-disabled:shadow-button-light dark:not-disabled:shadow-button-dark',
          'hover:not-disabled:bg-black',
          'active:not-disabled:bg-black active:not-disabled:shadow-primary-button-active not-disabled:dark:active:bg-linear-to-t',
          'disabled:bg-grey',
        ],
        secondary: [
          'not-disabled:bg-white-l1 not-disabled:text-black-l1 not-disabled:shadow-button-light dark:not-disabled:shadow-button-dark',
          'hover:not-disabled:bg-white dark:hover:not-disabled:bg-grey-l2',
          'active:not-disabled:bg-grey-l2 dark:active:not-disabled:bg-grey-l1 active:not-disabled:shadow-button-active-light dark:active:not-disabled:shadow-button-active-dark',
          'disabled:text-white disabled:bg-grey disabled:shadow-button-primary-disabled',
        ],
        tertiary: [
          'bg-transparent',
          'hover:not-disabled:bg-white dark:hover:not-disabled:bg-black-l1',
          'active:not-disabled:bg-grey-l2 dark:active:not-disabled:bg-grey-d3 active:not-disabled:shadow-button-active-light dark:active:not-disabled:shadow-button-active-dark',
          'disabled:text-grey',
        ],
        'tertiary-dark':
          'bg-button-tertiary text-button-primary hover:not-disabled:bg-button-tertiary-hover/10 active:not-disabled:bg-button-tertiary-active/15 active:not-disabled:shadow-secondary-button-active  disabled:text-button-primary-disabled',
        success:
          'bg-button-success text-white-l1 shadow-colored-button hover:not-disabled:bg-button-success-hover active:not-disabled:bg-button-success-active active:not-disabled:shadow-colored-button-active disabled:bg-button-success-disabled',
        destructive:
          'bg-button-destructive text-white-l1 shadow-colored-button hover:not-disabled:bg-button-destructive-hover active:not-disabled:bg-button-destructive-active active:not-disabled:shadow-colored-button-active disabled:bg-button-destructive-disabled',
        navigation: [
          'sm:px-6 py-2 relative sm:text-center sm:rounded-full',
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
        variant: [
          'primary',
          'secondary',
          'tertiary',
          'tertiary-dark',
          'success',
          'destructive',
        ],
        class: 'px-[8px] py-[4px]',
      },
      {
        iconOnly: false,
        inline: false,
        hasAdjacentIcon: false,
        size: ['medium', 'large'],
        variant: [
          'primary',
          'secondary',
          'tertiary',
          'tertiary-dark',
          'success',
          'destructive',
        ],
        class: 'px-3 py-4 sm:py-2',
      },
      {
        iconOnly: false,
        inline: false,
        hasAdjacentIcon: true,
        size: ['medium', 'large'],
        variant: [
          'primary',
          'secondary',
          'tertiary',
          'tertiary-dark',
          'success',
          'destructive',
        ],
        class: 'px-3 py-3 sm:py-1',
      },
      {
        iconOnly: true,
        inline: false,
        size: 'small',
        variant: [
          'primary',
          'secondary',
          'tertiary',
          'tertiary-dark',
          'success',
          'destructive',
        ],
        class: 'p-[2px]',
      },
      {
        iconOnly: true,
        size: 'medium',
        inline: false,
        variant: [
          'primary',
          'secondary',
          'tertiary',
          'tertiary-dark',
          'success',
          'destructive',
        ],
        class: 'p-[4px]',
      },
      {
        iconOnly: true,
        size: 'large',
        variant: [
          'primary',
          'secondary',
          'tertiary',
          'tertiary-dark',
          'success',
          'destructive',
        ],
        class: 'p-[6px]',
      },
      {
        inline: false,
        variant: 'tertiary',
        class: ['text-foreground-primary'],
      },
      {
        inline: true,
        variant: 'tertiary',
        class: [
          'text-button-tertiary',
          'hover:not-disabled:text-button-tertiary-hover',
          'active:not-disabled:text-button-tertiary-active',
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
      hasAdjacentIcon: false,
    },
  })
  const iconStyling = cva({
    base: 'size-4 m-0.5 shrink-0',
    variants: {
      ...buttonSizes,
      position: {
        left: '',
        right: '',
      },
      inline: {
        true: null,
        false: null,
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
        size: ['medium', 'large'],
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
        size: ['medium', 'large'],
        class: 'mr-[-6px]',
      },
    ],
    defaultVariants: {
      size: 'medium',
      inline: false,
    },
  })

  const contentsStyle = cva({
    variants: {
      style: {
        default: 'flex-row gap-0.5',
        headless: '',
      },
      display: {
        inline: 'inline-flex',
        flex: 'flex',
        contents: 'contents',
      },
      align: {
        start: 'justify-start',
        center: 'justify-center-safe',
        end: 'justify-end',
      },
      hasAdjacentIcon: {
        true: 'items-center-safe',
        false: 'items-baseline',
      },
    },
    defaultVariants: {
      style: 'default',
      align: 'center',
      display: 'flex',
      hasAdjacentIcon: false,
    },
  })

  type StyleProps = VariantProps<typeof style>
  type ContentsStyleProps = VariantProps<typeof contentsStyle>

  export interface ButtonStyle
    extends HTMLButtonElement,
      Omit<StyleProps, 'variant'>,
      Required<Pick<StyleProps, 'variant'>> {}

  interface BaseProps
    extends Pick<SvelteHTMLElements['div'], 'class'>,
      Pick<ContentsStyleProps, 'align' | 'display'>,
      StyleProps {
    loading?: boolean
    onclick?: (event: MouseEvent) => void
    children?: Snippet
    Icon?: Component<SvelteHTMLElements['svg']>
    LeftIcon?: Component<SvelteHTMLElements['svg']>
    RightIcon?: Component<SvelteHTMLElements['svg']>
    tooltip?: string | undefined
    loadingTooltip?: string | undefined
    openInNewTab?: boolean
    ariaExpanded?: boolean
    ariaCurrent?:
      | boolean
      | 'page'
      | 'step'
      | 'location'
      | 'date'
      | 'time'
      | null
  }

  interface ButtonProps
    extends BaseProps,
      Omit<
        SvelteHTMLElements['button'],
        | 'children'
        | 'onclick'
        | 'title'
        | 'ariaExpanded'
        | 'ariaCurrent'
        | 'display'
        | 'inline'
      > {
    href?: never
    download?: never
    external?: never
  }
  export interface LinkProps
    extends BaseProps,
      Omit<
        SvelteHTMLElements['a'],
        | 'children'
        | 'onclick'
        | 'type'
        | 'title'
        | 'ariaExpanded'
        | 'ariaCurrent'
        | 'display'
        | 'inline'
      > {
    external?: boolean
    type?: never
  }
</script>

<script lang="ts">
  import ProgressIndicator from '$lib/components/ProgressIndicator/ProgressIndicator.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { cva, cx, type VariantProps } from '$lib/styles/cva'
  import type { TypographyProps } from '$lib/styles/Typography'
  import type { Component, Snippet } from 'svelte'
  import type { SvelteHTMLElements } from 'svelte/elements'

  type Props = ButtonProps | LinkProps
  let {
    variant,
    type = 'submit',
    size = 'medium',
    display,
    loading = false,
    Icon,
    LeftIcon,
    RightIcon,
    onclick,
    tooltip = undefined,
    loadingTooltip = undefined,
    openInNewTab = false,
    ariaExpanded = undefined,
    ariaCurrent = undefined,
    align,
    external,
    ...props
  }: Props = $props()

  const { element, ...elementProps } = $derived.by(() => {
    const element = props.href ? 'a' : 'button'
    return {
      element,
      role: props.role ?? (props.href ? 'link' : 'button'),
      type: element === 'button' ? type : undefined,
      ...(props as unknown as SvelteHTMLElements[typeof element]),
    }
  })
  const contentsElement = $derived(display === 'inline' ? 'span' : 'div')
  let DisplayIcon = $derived(loading ? ProgressIndicator : Icon)
  let linkRelatedProps = $derived.by(() => {
    let relationships: string[] = []
    if (external) {
      relationships.push('external')
    }
    if (openInNewTab) {
      relationships.push('noopener', 'noreferrer')
    }
    return {
      ...(openInNewTab ? { target: '_blank' } : ''),
      ...(relationships.length > 0 ? { rel: relationships.join(' ') } : {}),
    }
  })
</script>

<svelte:element
  this={element}
  {...elementProps}
  {onclick}
  class={cx(
    style({
      variant,
      size,
      inline: display === 'inline',
      hasAdjacentIcon: !!LeftIcon || !!RightIcon,
      iconOnly: Icon ? true : false,
      class: props.class,
    })
  )}
  title={tooltip}
  {...linkRelatedProps}
  aria-expanded={ariaExpanded}
  aria-current={ariaCurrent}
>
  {#if Icon}
    <DisplayIcon class="pointer-events-none size-5" tooltip={loadingTooltip}
    ></DisplayIcon>
  {:else}
    {#if loading}
      <ProgressIndicator
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        tooltip={loadingTooltip}
      />
    {/if}
    <svelte:element
      this={contentsElement}
      class={contentsStyle({
        style: variant !== 'headless' ? 'default' : 'headless',
        ...(display ? { display } : {}),
        ...(align ? { align } : {}),
        hasAdjacentIcon: !!LeftIcon || !!RightIcon,
      })}
      class:invisible={loading}
    >
      {#if LeftIcon}
        <LeftIcon
          class={iconStyling({
            position: 'left',
            size,
            inline: display === 'inline',
          })}
        ></LeftIcon>
      {/if}
      {#if display === 'inline'}
        <span>{@render props.children?.()}</span>
      {:else if display === 'contents'}
        {@render props.children?.()}
      {:else}
        <Text type={textType(variant, size)} color="unstyled">
          {@render props.children?.()}
        </Text>
      {/if}
      {#if RightIcon}
        <RightIcon
          class={iconStyling({
            position: 'right',
            size,
            inline: display === 'inline',
          })}
        ></RightIcon>
      {/if}
    </svelte:element>
  {/if}
</svelte:element>
