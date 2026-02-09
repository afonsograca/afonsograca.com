<script lang="ts">
  import type { LinkProps } from '$lib/components/Button/Button.svelte'
  import Button from '$lib/components/Button/Button.svelte'

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  let props: LinkProps = $props()
</script>

<Button {...props} variant="tertiary"></Button>
