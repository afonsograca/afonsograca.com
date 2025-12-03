<script lang="ts">
  import type { LinkProps, } from '$lib/components/Button/Button.svelte'
  import Button from '$lib/components/Button/Button.svelte'
  import { cx, } from '$lib/styles/cva'
  import type { SvelteHTMLElements, } from 'svelte/elements'

  export interface Props extends Omit<LinkProps, 'class'>, Pick<SvelteHTMLElements['a'], 'class'> {
  }

  let { children, ...props }: Props = $props()
</script>

<Button
  {...props}
  class={cx(
    'text-foreground-primary cursor-pointer',
    props.inline ? 'inline-block' : 'flex items-center justify-center hover:bg-border p-2 rounded-full ',
    props.class,
  )}
>
  {@render     children?.()}
</Button>
