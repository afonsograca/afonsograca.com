<script lang="ts">
  import { page } from '$app/state'
  import Button, { type LinkProps } from '$lib/components/Button/Button.svelte'
  import type { Snippet } from 'svelte'

  interface Props
    extends Pick<LinkProps, 'href' | 'class' | 'children' | 'onclick'> {
    children?: Snippet
  }

  let { href, children, ...props }: Props = $props()

  let isSelected = $derived(href ? page.url.pathname.startsWith(href) : false)
</script>

<Button
  {href}
  variant="navigation"
  {...props}
  ariaCurrent={isSelected ? 'page' : undefined}
  align="start"
>
  {@render children?.()}
</Button>
