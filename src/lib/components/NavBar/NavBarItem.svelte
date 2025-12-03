<script lang="ts">
  import { page, } from '$app/state'
  import Button, { type LinkProps, } from '$lib/components/Button/Button.svelte'
  type Props = Pick<LinkProps, 'href' | 'children' | 'onclick'>

  let { href, ...props }: Props = $props()

  let isSelected = $derived(href ? page.url.pathname.startsWith(href,) : false,)
</script>
<Button
  href={href}
  variant="navigation"
  {...props}
  ariaCurrent={isSelected ? 'page' : undefined}
>
</Button>
