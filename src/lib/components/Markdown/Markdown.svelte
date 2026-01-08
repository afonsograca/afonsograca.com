<script lang="ts">
  import Token from '$lib/components/Markdown/renderers/Token.svelte'
  import { tokenize, } from '$lib/components/Markdown/tokenizer.svelte'

  interface Props {
    content: string
  }

  let { content, }: Props = $props()

  let tokens = $derived(tokenize(content,),)
</script>

{#each   tokens as token, index (  index)}
  <Token {token} />
{/each}
