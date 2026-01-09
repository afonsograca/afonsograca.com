<script module lang="ts">
  const style = cva({
    base: 'inline-flex flex-row items-center px-2',
    variants: {
      tone: {
        neutral: 'bg-background-neutral text-foreground-neutral',
        info: 'bg-background-info text-foreground-info',
        success: 'bg-background-success text-foreground-success',
        warning: 'bg-background-warning text-foreground-warning',
        danger: 'bg-background-error text-foreground-error',
      },
      size: {
        default: 'rounded-full py-0.5',
        large: 'rounded-lg py-1',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },)
  type StyleProps = VariantProps<typeof style>
  export interface BadgeProps extends Omit<StyleProps, 'tone'>, Required<Pick<StyleProps, 'tone'>> {}
  export type BadgeTone = BadgeProps['tone']
</script>

<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import { cva, type VariantProps, } from '$lib/styles/cva'
  import type { Component, Snippet, } from 'svelte'
  import type { SvelteHTMLElements, } from 'svelte/elements'

  interface Props extends BadgeProps, Pick<SvelteHTMLElements['div'], 'class'> {
    Icon?: Component<SvelteHTMLElements['svg']>
    children?: Snippet
  }

  let { tone, size = undefined, Icon = undefined, ...props }: Props = $props()
</script>

<div class={style({ tone, size, class: props.class, },)}>
  {#if     Icon}
    <Icon class="l-3 mr-1 -ml-0.5 w-3 fill-current" />
  {/if}
  <Text type="caption" color="unstyled" class="text-nowrap">
    {@render       props.children?.()}
  </Text>
</div>
