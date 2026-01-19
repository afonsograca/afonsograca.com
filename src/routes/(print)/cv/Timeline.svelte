<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    children: Snippet
  }
  let { children }: Props = $props()
</script>

<div class="flex flex-col gap-0 relative sm:ml-15">
  <div
    class={[
      'absolute z-0 left-2 -translate-x-1/2 inset-y-0 w-0 border-l border-grey-d1',
      'mask-[linear-gradient(to_bottom,transparent,var(--color-foreground-tertiary)_1rem,black_calc(100%-1rem),transparent)]',
    ]}
  ></div>
  {@render children()}
</div>
