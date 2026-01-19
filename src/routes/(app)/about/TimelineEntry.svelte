<script lang="ts">
  import Markdown from '$lib/components/Markdown/Markdown.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import type { PinEntry } from '$lib/copy/about.ts'
  import { cx } from '$lib/styles/cva'
  import type { ClassValue, HTMLAttributes } from 'svelte/elements'
  import Ship from '~icons/iconoir/box-iso'
  import Relocation from '~icons/iconoir/globe'
  import Education from '~icons/iconoir/graduation-cap'
  import Speaking from '~icons/iconoir/megaphone'
  import Work from '~icons/iconoir/suitcase'

  interface Props extends Pick<HTMLAttributes<HTMLElement>, 'class' | 'style'> {
    entry: PinEntry
    shouldShowMarker: boolean
    shouldShowYear?: boolean
  }

  const defaultMarkerStyle = `--border-color: var(--color-foreground-tertiary); --background-color: var(--color-background);`
  let {
    entry,
    shouldShowMarker,
    shouldShowYear = false,
    ...props
  }: Props = $props()
  let Icon = $derived.by(() => {
    if (typeof entry === 'string') {
      return undefined
    }
    if (entry.type === 'work') {
      return Work
    } else if (entry.type === 'education') {
      return Education
    } else if (entry.type === 'ship') {
      return Ship
    } else if (entry.type === 'relocation') {
      return Relocation
    } else if (entry.type === 'speaking') {
      return Speaking
    }
  })

  let isMarkerMandatory = $derived(
    shouldShowMarker && (entry.type === 'work' || entry.type === 'education')
  )
  let markerStyle = $derived.by(() => {
    if (entry?.type === 'work' || entry?.type === 'education') {
      return `--background-color: ${entry.tint}; --border-color: ${entry.tint};`
    }
    return defaultMarkerStyle
  })
</script>

{#snippet timelineEntry(
  entry: PinEntry | string,
  showMarker: boolean,
  mandatoryMarker: boolean,
  style: string,
  extraClasses?: ClassValue | null,
  extraStyles?: string | null
)}
  <div class={cx('relative flex flex-row gap-5 py-2', extraClasses)}>
    <div
      class={[
        'z-10 size-4 mt-1.5 rounded-full border shrink-0',
        'bg-(--background-color) border-(--border-color)',
        showMarker ?
          mandatoryMarker ? 'visible'
          : 'invisible sm:visible'
        : 'invisible',
        extraClasses,
      ]}
      style={[style, extraStyles ?? ''].join(' ')}
    ></div>
    {#if typeof entry === 'string'}
      <Text type="callout" class="mt-0.5">{entry}</Text>
    {:else}
      <div class="flex flex-row gap-2">
        <Icon class="size-4 mt-1.5 shrink-0" />
        <Markdown content={entry.description}></Markdown>
      </div>
      {#if shouldShowYear}
        <Text
          type="callout"
          class="absolute top-3 -left-4 w-12 -translate-x-12 text-end"
        >
          {entry.date.getFullYear().toString()}
        </Text>
      {/if}
    {/if}
  </div>
{/snippet}

{#if shouldShowYear}
  {@render timelineEntry(
    entry.date.getFullYear().toString(),
    true,
    true,
    defaultMarkerStyle,
    'sm:hidden'
  )}
{/if}
{@render timelineEntry(
  entry,
  shouldShowMarker,
  isMarkerMandatory,
  markerStyle,
  props?.class,
  props?.style
)}
