<script lang="ts">
  import type { LinkProps } from '$lib/components/Button/Button.svelte'
  import Button from '$lib/components/Button/Button.svelte'
  import { cx } from '$lib/styles/cva'

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  let { children, ...props }: LinkProps = $props()
</script>

<Button
  {...props}
  class={cx(
    'text-foreground-primary cursor-pointer',
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    props.inline ? 'inline-block' : (
      'flex items-center justify-center hover:bg-border p-2 rounded-full '
    ),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
    props.class
  )}
>
  <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-call -->
  {@render children?.()}
</Button>
