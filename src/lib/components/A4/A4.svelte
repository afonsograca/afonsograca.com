<script lang="ts">
  import { cx } from '$lib/styles/cva'
  import type { Snippet } from 'svelte'
  import type { HTMLAttributes } from 'svelte/elements'

  interface Props extends HTMLAttributes<HTMLElement> {
    children?: Snippet
  }

  let { children, class: className, ...props }: Props = $props()
</script>

<section
  {...props}
  class={cx(
    'min-h-[297mm] print:min-h-0 p-8 not-last:break-after-page',
    className
  )}
>
  {@render children?.()}
</section>
