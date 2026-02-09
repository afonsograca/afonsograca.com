<script lang="ts">
  import { asset } from '$app/paths'
  import Text from '$lib/components/Text/Text.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    type: 'figure' | 'inline'
    src: string
    alt?: string
    title?: string | null
    children?: Snippet
  }

  let { type, src, alt, title, children }: Props = $props()

  let isExternalSrc = $derived(/^https?:\/\//.test(src))
  const imageClass = 'w-full sm:w-3/5 mx-auto object-contain rounded-lg'
</script>

{#snippet image()}
  {#if isExternalSrc}
    <img {src} {alt} {title} class={imageClass} />
  {:else}
    <enhanced:img src={asset(src)} {alt} {title} class={imageClass} />
  {/if}
{/snippet}
{#if type === 'figure'}
  <figure>
    {@render image()}
    {#if children}
      <figcaption class="text-center pt-2">
        <Text type="caption">
          {@render children()}
        </Text>
      </figcaption>
    {/if}
  </figure>
{:else}
  {@render image()}
{/if}
