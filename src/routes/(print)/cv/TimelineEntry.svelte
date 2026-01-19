<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    color?: string
    children: Snippet
  }
  let { color = undefined, children }: Props = $props()
</script>

<div class="flex flex-row gap-2 py-2">
  <div
    class={color ?
      [
        'z-10 size-4 mt-1.5 rounded-full border shrink-0',
        'bg-(--background-color) border-(--border-color)',
      ]
    : 'bg-transparent size-4'}
    style={color ?
      `--background-color: ${color}; --border-color: ${color};`
    : undefined}
  ></div>
  {@render children()}
</div>
