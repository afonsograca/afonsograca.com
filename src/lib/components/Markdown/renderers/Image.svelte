<script lang="ts">
  import { asset, } from '$app/paths'
  import Text from '$lib/components/Text/Text.svelte'

  interface Props {
    type: 'figure' | 'inline'
    src: string
    alt?: string
    title?: string
  }

  let { type, src, alt, title, }: Props = $props()

  let isExternalSrc = $derived(/^https?:\/\//.test(src,),)
  const imageClass = 'w-full sm:w-3/5 mx-auto object-contain rounded-lg'
</script>

{#snippet image()}
  {#if   isExternalSrc}
    <img src={src} alt={alt} title={title} class={imageClass} />
  {:else}
    <enhanced:img src={asset(src,)} alt={alt} title={title} class={imageClass} />
  {/if}
{/snippet}
{#if   type === 'figure'}
  <figure>
    {@render     image()}
    {#if     alt}
      <figcaption class="text-center pt-2">
        <Text type="caption">{alt}</Text>
      </figcaption>
    {/if}
  </figure>
{:else}
  {@render   image()}
{/if}
