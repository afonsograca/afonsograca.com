<script lang="ts">
  import Button from '$lib/components/Button/Button.svelte'
  import { type Snippet, } from 'svelte'

  interface Props {
    href: string
    title?: string
    children?: Snippet
  }

  let { href, title, children, }: Props = $props()
</script>

<Button
  variant="tertiary"
  inline
  href={href}
  tooltip={title}
  openInNewTab
>
  {@render     children?.()}
</Button>
