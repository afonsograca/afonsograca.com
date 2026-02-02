<script lang="ts">
  import { asset } from '$app/paths'
  import Badge from '$lib/components/Badge/Badge.svelte'
  import Button from '$lib/components/Button/Button.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import type { PastTalk } from '$lib/copy/talks.ts'
  import Play from '~icons/iconoir/play'

  interface Props {
    talk: PastTalk
  }

  let { talk }: Props = $props()
</script>

<div
  class="flex flex-col sm:flex-row sm:not-last:border-b sm:border-border gap-3 sm:gap-0"
>
  <Button
    variant="headless"
    display="contents"
    href={talk.slidesUrl}
    openInNewTab
    external
    class="overflow-hidden rounded-none"
  >
    <enhanced:img
      src={asset(talk.asset)}
      alt={talk.title}
      class={[
        'object-contain h-50 hover:scale-105 hover:brightness-75 transition-all!',
      ]}
    />
  </Button>
  <div class="flex flex-col gap-2 flex-1 sm:p-4">
    <div class="flex flex-row justify-between items-center">
      <Text type="title1">{talk.title}</Text>
      {#if talk.videoUrl}
        <Button
          variant="primary"
          LeftIcon={Play}
          href={talk.videoUrl}
          openInNewTab
          external>Watch</Button
        >
      {/if}
    </div>
    <Text type="title3">
      {#if talk.url}
        <Button
          variant="tertiary"
          href={talk.url}
          openInNewTab
          external
          display="inline">{talk.organizer}</Button
        >
      {:else}
        <span>{talk.organizer}</span>
      {/if}
      · <span>{talk.location}</span> ·
      <span>{talk.date.getFullYear().toString()}</span>
    </Text>
    <Text type="body">{talk.description}</Text>
    <div class="inline-flex flex-row flex-wrap gap-1">
      {#each talk.tags as tag, index (index)}
        <Badge tone="neutral">{tag}</Badge>
      {/each}
    </div>
  </div>
</div>
