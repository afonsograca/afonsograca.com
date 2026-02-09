<script lang="ts">
  import Code from '$lib/components/Markdown/renderers/Code.svelte'
  import Italics from '$lib/components/Markdown/renderers/Em.svelte'
  import Generic from '$lib/components/Markdown/renderers/Generic.svelte'
  import Heading from '$lib/components/Markdown/renderers/Heading.svelte'
  import Image from '$lib/components/Markdown/renderers/Image.svelte'
  import Link from '$lib/components/Markdown/renderers/Link.svelte'
  import List from '$lib/components/Markdown/renderers/List.svelte'
  import ListItem from '$lib/components/Markdown/renderers/ListItem.svelte'
  import Newline from '$lib/components/Markdown/renderers/Newline.svelte'
  import Paragraph from '$lib/components/Markdown/renderers/Paragraph.svelte'
  import Space from '$lib/components/Markdown/renderers/Space.svelte'
  import Bold from '$lib/components/Markdown/renderers/Strong.svelte'
  import {
    tokenize,
    type SupportedToken,
  } from '$lib/components/Markdown/tokenizer.svelte'

  interface Props {
    content: string
  }

  let { content }: Props = $props()

  let tokens = $derived(tokenize(content))
</script>

{#snippet valueContents(value: SupportedToken[] | string)}
  {#if Array.isArray(value)}
    {#each value as child, index (index)}
      {@render tokenContents(child)}
    {/each}
  {:else}
    {value}
  {/if}
{/snippet}

{#snippet tokenContents(token: SupportedToken)}
  {#if token.type === 'image'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Image {...token.props}>{@render valueContents(token.value)}</Image>
  {:else if token.type === 'heading'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Heading {...token.props}>{@render valueContents(token.value)}</Heading>
  {:else if token.type === 'link'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Link {...token.props}>{@render valueContents(token.value)}</Link>
  {:else if token.type === 'code'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Code {...token.props}>{@render valueContents(token.value)}</Code>
  {:else if token.type === 'list'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <List>{@render valueContents(token.value)}</List>
  {:else if token.type === 'list_item'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <ListItem>{@render valueContents(token.value)}</ListItem>
  {:else if token.type === 'paragraph'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Paragraph>{@render valueContents(token.value)}</Paragraph>
  {:else if token.type === 'italics'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Italics>{@render valueContents(token.value)}</Italics>
  {:else if token.type === 'bold'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Bold>{@render valueContents(token.value)}</Bold>
  {:else if token.type === 'text'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    {@render valueContents(token.value)}
  {:else if token.type === 'newline'}
    <Newline />
  {:else if token.type === 'space'}
    <Space />
  {:else if token.type === 'unsupported'}
    <!-- eslint-disable-next-line @typescript-eslint/no-unsafe-argument -->
    <Generic>{@render valueContents(token.value)}</Generic>
  {/if}
{/snippet}

{#each tokens as token, index (index)}
  {@render tokenContents(token)}
{/each}
