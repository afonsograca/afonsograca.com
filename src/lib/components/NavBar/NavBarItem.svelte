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
    props.class
  )}
>
  {@render children?.()}
</Button>

<!-- 
[
  'sm:px-6 py-2 sm:mx-2 relative sm:text-center sm:rounded-full',
  'sm:hover:bg-border/50 sm:hover:rounded-full',
  "sm:hover:before:content-[''] sm:hover:before:absolute sm:hover:before:pointer-events-none sm:hover:before:inset-0 sm:hover:before:rounded-full sm:hover:before:shadow-chamfered-light dark:sm:hover:before:shadow-chamfered-dark sm:hover:before:mix-blend-luminosity",
  "sm:active:bg-surface sm:active:before:content-[''] sm:active:before:absolute sm:active:before:pointer-events-none sm:active:before:inset-0 sm:active:before:rounded-full sm:active:before:shadow-concave-light dark:sm:active:before:shadow-concave-dark sm:active:before:mix-blend-luminosity sm:active:before:z-10",
  'sm:aria-[current=page]:bg-border sm:aria-[current=page]:rounded-full',
  "sm:aria-[current=page]:before:shadow-concave-light dark:sm:aria-[current=page]:before:shadow-concave-dark sm:aria-[current=page]:before:mix-blend-luminosity sm:aria-[current=page]:before:z-10",
]
-->
