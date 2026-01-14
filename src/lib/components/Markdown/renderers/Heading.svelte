<script module lang="ts">
  const variantForLevel = (level: number,) => {
    if (level === 1) return 'largeTitle'
    if (level === 2) return 'title1'
    if (level === 3) return 'title2'
    if (level === 4) return 'title3'
    if (level === 5) return 'headline'
    if (level === 6) return 'subhead'
    return 'body'
  }
</script>
<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'

  import { type Snippet, } from 'svelte'

  interface Props {
    level: number
    children?: Snippet
  }

  let { level, children, }: Props = $props()
</script>

<Text type={variantForLevel(level,)} class={level > 1 ? 'mb-2' : 'mb-4'}>
  {@render     children?.()}
</Text>
