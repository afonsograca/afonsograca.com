<script lang="ts">
  import Self from '$lib/components/Markdown/renderers/Token.svelte'
  import type { SupportedToken, } from '$lib/components/Markdown/tokenizer.svelte'

  interface Props {
    token: SupportedToken
  }

  let { token, }: Props = $props()
</script>

{#snippet contents(token: SupportedToken,)}
  {#if   'value' in token}
    {#if   Array.isArray(token.value,)}
      {#each   token.value as child, index (  index)}
        <Self token={child}></Self>
      {/each}
    {:else}
      {token.value}
    {/if}
  {/if}
{/snippet}

{#if   'Component' in token}
  <token.Component {...('props' in token ? token.props : {})}>
    <!-- eslint-disable-next-line @typescript-eslint/no-confusing-void-expression -->
    {@render     contents(token,)}
  </token.Component>
{:else}
  <!-- eslint-disable-next-line @typescript-eslint/no-confusing-void-expression -->
  {@render   contents(token,)}
{/if}
