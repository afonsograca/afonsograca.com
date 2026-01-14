<script lang="ts">
  import { type Snippet, } from 'svelte'

  interface Props {
    children?: Snippet
  }

  let { children, }: Props = $props()
</script>

<ul class="ml-4 list-outside list-disc">
  {@render     children?.()}
</ul>
