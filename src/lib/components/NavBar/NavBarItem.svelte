<script lang="ts">
  import { page, } from '$app/state'
  import Link, { type Props as LinkProps, } from '$lib/components/Link/Link.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { cx, } from '$lib/styles/cva'

  interface Props extends Pick<LinkProps, 'destination' | 'children'> {
    title: string
  }

  let { title, destination, children, }: Props = $props()

  let isSelected = $derived(page.url.pathname.startsWith(destination,),)
</script>
<Link
  destination={destination}
  class={cx(
    'px-6 relative text-center',
    "hover:before:content-[''] hover:before:absolute hover:before:pointer-events-none hover:before:inset-0 hover:before:rounded-full hover:before:shadow-chamfered-light dark:hover:before:shadow-chamfered-dark hover:before:mix-blend-luminosity",
    "active:bg-surface active:before:content-[''] active:before:absolute active:before:pointer-events-none active:before:inset-0 active:before:rounded-full active:before:shadow-concave-light dark:active:before:shadow-concave-dark active:before:mix-blend-luminosity active:before:z-10",
    'aria-[current=page]:bg-border aria-[current=page]:rounded-full',
    "aria-[current=page]:before:content-[''] aria-[current=page]:before:absolute aria-[current=page]:before:pointer-events-none aria-[current=page]:before:inset-0 aria-[current=page]:before:rounded-full aria-[current=page]:before:shadow-concave-light dark:aria-[current=page]:before:shadow-concave-dark aria-[current=page]:before:mix-blend-luminosity aria-[current=page]:before:z-10",
  )}
  aria-current={isSelected ? 'page' : false}
>
  <Text type="navigation">{title}</Text>
</Link>
