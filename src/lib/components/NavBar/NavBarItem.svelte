<script lang="ts">
  import { page } from '$app/state'
  import Button, { type LinkProps } from '$lib/components/Button/Button.svelte'
  import { cx } from '$lib/styles/cva'
  import type { Snippet } from 'svelte'

  interface Props
    extends Pick<
      LinkProps,
      'href' | 'class' | 'children' | 'onclick' | 'align'
    > {
    children?: Snippet
  }

  let { href, align = 'start', children, ...props }: Props = $props()

  let isSelected = $derived(href ? page.url.pathname.startsWith(href) : false)
</script>

<Button
  {href}
  variant="navigation"
  {...props}
  ariaCurrent={isSelected ? 'page' : undefined}
  {align}
  class={cx(
    'sm:flex-1',
    'sm:aria-[current=page]:before:[anchor-name:--nav-bar-item-selected]',
    `sm:before:content-[''] sm:before:absolute`,
    'sm:before:-inset-y-0.5 sm:before:-inset-x-2',
    'sm:hover:before:[anchor-name:--nav-bar-item-hover]',
    'sm:not-group-hover/nav-bar-items:aria-[current=page]:before:[anchor-name:--nav-bar-item-selected,--nav-bar-item-hover]',
    'sm:aria-[current=page]:hover:before:[anchor-name:--nav-bar-item-selected,--nav-bar-item-hover]',
    props.class,
  )}
>
  {@render children?.()}
</Button>
