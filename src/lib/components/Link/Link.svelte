<script lang="ts">
  import { cx, } from '$lib/styles/cva'
  import type { Snippet, } from 'svelte'
  import type { HTMLAnchorAttributes, } from 'svelte/elements'

  export interface Props extends Omit<HTMLAnchorAttributes, 'href'> {
    children?: Snippet
    openInNewTab?: boolean
    destination: string
    inline?: boolean
  }

  let { destination, children, openInNewTab = false, inline = false, ...props }: Props = $props()
</script>

<a
  href={destination}
  target={openInNewTab ? '_blank' : undefined}
  rel={openInNewTab ? 'nofollow noopener noreferrer' : undefined}
  {...props}
  class={cx(
    'text-foreground-primary transition-colors duration-300 ease-in-out cursor-pointer',
    inline ? 'inline-block' : 'flex items-center justify-center hover:bg-border p-2 rounded-full ',
    props.class,
  )}
>
  {@render     children?.()}
</a>
