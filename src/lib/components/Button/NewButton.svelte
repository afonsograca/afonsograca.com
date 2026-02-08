<script module lang="ts">
  const textType = (variant?: string): TypographyProps['type'] =>
    variant === 'navigation' ? 'navigation' : 'button'

  const style = cva({
    base: [
      'group/button relative cursor-pointer w-fit disabled:cursor-auto rounded-full',
    ],
    variants: {
      inline: {
        true: 'inline-block',
        false: '',
      },
      leftIcon: {
        true: null,
        false: null,
      },
      rightIcon: {
        true: null,
        false: null,
      },
      iconOnly: {
        true: '',
        false: '',
      },
      collapsible: {
        true: null,
        false: null,
      },
      variant: {
        headless: null,
        primary: [
          'not-disabled:bg-black-l1 text-white',
          'not-disabled:shadow-primary-button hover:not-disabled:shadow-primary-button-hover',
          'active:not-disabled:translate-y-[3px] active:not-disabled:scale-98',
          'active:not-disabled:shadow-primary-button-active',
          'disabled:bg-grey dark:disabled:bg-grey-d2',
        ],
        secondary: [
          'not-disabled:bg-red not-disabled:text-black-l1 not-disabled:shadow-button-light dark:not-disabled:shadow-button-dark',
          'hover:not-disabled:bg-white dark:hover:not-disabled:bg-grey-l2',
          'active:not-disabled:bg-grey-l2 dark:active:not-disabled:bg-grey-l1 active:not-disabled:shadow-button-active-light dark:active:not-disabled:shadow-button-active-dark',
          'disabled:text-white disabled:bg-grey disabled:shadow-button-primary-disabled',
        ],
        tertiary: [
          'bg-transparent',
          'hover:not-disabled:bg-white dark:hover:not-disabled:bg-black-l1 hover:not-disabled:scale-102',
          'active:not-disabled:bg-grey-l2 dark:active:not-disabled:bg-grey-d3 active:not-disabled:scale-98',
          'sm:transition-[background,scale] sm:duration-150 sm:delay-100 sm:ease-linear',
          'disabled:text-grey',
        ],
        navigation: ['sm:px-6 py-2 relative sm:text-center sm:rounded-full'],
      },
    },
    compoundVariants: [
      {
        variant: ['primary', 'secondary'],
        class: [
          'sm:not-disabled:hover:rotate-x-25 sm:not-disabled:active:rotate-x-25',
          'sm:transition-[transform,box-shadow,translate,scale] sm:duration-150 sm:delay-100 sm:ease-linear',
        ],
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: false,
        rightIcon: false,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'px-4 sm:px-3 py-3.5 sm:py-2',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: true,
        rightIcon: false,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'pr-4 sm:pr-3 py-3 sm:py-1.5',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: true,
        rightIcon: false,
        collapsible: false,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'pl-3 sm:pl-1.5',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: true,
        rightIcon: false,
        collapsible: true,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'pl-3 sm:group-hover/button:pl-1.5',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: true,
        rightIcon: false,
        collapsible: true,
        variant: ['primary', 'secondary'],
        class: 'sm:transition-[transform,box-shadow,translate,scale]',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: true,
        rightIcon: false,
        collapsible: true,
        variant: 'tertiary',
        class: 'sm:transition-[transform,background,scale]',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: false,
        rightIcon: true,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'pl-4 sm:pl-3 py-3 sm:py-1.5',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: false,
        rightIcon: true,
        collapsible: false,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'pr-3 sm:pr-1.5',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: false,
        rightIcon: true,
        collapsible: true,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'pr-3 sm:group-hover/button:pr-1.5',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: false,
        rightIcon: true,
        collapsible: true,
        variant: ['primary', 'secondary'],
        class: 'sm:transition-[transform,box-shadow,translate,scale]',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: false,
        rightIcon: true,
        collapsible: true,
        variant: 'tertiary',
        class: 'sm:transition-[transform,background,scale]',
      },
      {
        iconOnly: false,
        inline: false,
        leftIcon: true,
        rightIcon: true,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'px-3 sm:px-1.5 py-3 sm:py-1.5',
      },
      {
        iconOnly: true,
        variant: ['primary', 'secondary', 'tertiary'],
        class: 'p-3 sm:p-1.5',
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
        leftIcon: true,
        class: 'align-middle',
      },
      {
        inline: true,
        rightIcon: true,
        class: 'align-middle',
      },
      {
        inline: true,
        leftIcon: false,
        rightIcon: false,
        class: 'align-baseline',
      },
    ],
    defaultVariants: {
      iconOnly: false,
      inline: false,
      leftIcon: false,
      rightIcon: false,
    },
  })

  const contentsStyle = cva({
    variants: {
      style: {
        default: 'flex-row',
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
      collapsible: {
        true: [
          'gap-0.5 sm:gap-0',
          'sm:group-hover/button:gap-0.5',
          'sm:transition-[gap] duration-150 delay-100 ease-linear',
        ],
        false: 'gap-0.5',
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
      Omit<StyleProps, 'variant' | 'leftIcon' | 'rightIcon' | 'collapsible'>,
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
    collapsible?: boolean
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
    collapsible = true,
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
  let hasAdjacentIcon = $derived.by(() => !!LeftIcon || !!RightIcon)
  let canCollapse = $derived.by(() => {
    if (Icon || !collapsible) return false
    return hasAdjacentIcon
  })
</script>

<svelte:element
  this={element}
  {...elementProps}
  {onclick}
  class={cx(
    style({
      variant,
      inline: display === 'inline',
      leftIcon: !!LeftIcon,
      rightIcon: !!RightIcon,
      iconOnly: Icon ? true : false,
      collapsible: canCollapse,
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
        style: variant === 'headless' ? 'headless' : 'default',
        ...(display ? { display } : {}),
        ...(align ? { align } : {}),
        hasAdjacentIcon,
        collapsible: canCollapse,
      })}
      class:invisible={loading}
    >
      {#if LeftIcon}
        <LeftIcon class="size-4 m-0.5 shrink-0"></LeftIcon>
      {/if}
      {#if display === 'inline'}
        <span class="whitespace-nowrap">{@render props.children?.()}</span>
      {:else if display === 'contents'}
        {@render props.children?.()}
      {:else}
        {#snippet label()}
          <Text
            type={textType(variant)}
            color="unstyled"
            class={[
              'whitespace-nowrap',
              canCollapse ? 'sm:overflow-hidden' : '',
            ]}
          >
            {@render props.children?.()}
          </Text>
        {/snippet}
        {#if canCollapse}
          <div
            class={[
              'sm:grid sm:grid-cols-[0fr] sm:overflow-hidden sm:group-hover/button:grid-cols-[1fr]',
              'sm:transition-[grid-template-columns] duration-150 delay-100 ease-linear',
            ]}
          >
            {@render label()}
          </div>
        {:else}
          {@render label()}
        {/if}
        <div
          class={canCollapse ?
            [
              'sm:grid sm:grid-cols-[0fr] sm:overflow-hidden sm:group-hover/button:grid-cols-[1fr]',
              'sm:transition-[grid-template-columns] duration-150 delay-100 ease-linear',
            ]
          : []}
        ></div>
      {/if}
      {#if RightIcon}
        <RightIcon class="size-4 m-0.5 shrink-0"></RightIcon>
      {/if}
    </svelte:element>
  {/if}
</svelte:element>
