<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import type { Snippet, } from 'svelte'

  interface Props {
    type: 'inline' | 'block'
    children?: Snippet
  }

  let { type, children, }: Props = $props()
</script>

<Text type={type === 'inline' ? 'code' : 'codeBlock'} inline>
  {@render     children?.()}
</Text>
