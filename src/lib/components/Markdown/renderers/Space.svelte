<script lang="ts">
  import { type Snippet } from 'svelte'

  interface Props {
    children?: Snippet
  }

  let { children }: Props = $props()
</script>

{@render children?.()}
<span class="block h-lh"></span>
