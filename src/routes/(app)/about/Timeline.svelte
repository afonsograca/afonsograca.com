<script lang="ts">
  import type { PinEntry } from '$lib/copy/about.ts'
  import { flip } from 'svelte/animate'
  import { SvelteMap, SvelteSet } from 'svelte/reactivity'
  import { fly } from 'svelte/transition'
  import TimelineEntry from './TimelineEntry.svelte'

  interface Props {
    entries?: PinEntry[]
  }
  let { entries }: Props = $props()

  let sortedEntries = $derived(
    entries?.toSorted((a, b) => b.date.getTime() - a.date.getTime()),
  )
  let mostRecentEntriesOfTheYear = $derived.by(() => {
    let yearMap = new SvelteMap<number, PinEntry>()
    for (const entry of sortedEntries ?? []) {
      const year = entry.date.getFullYear()
      if (yearMap.has(year)) continue
      yearMap.set(year, entry)
    }
    return new SvelteSet<PinEntry>(yearMap.values())
  })

  const isMostRecentEntryOfItsYear = (entry: PinEntry) =>
    mostRecentEntriesOfTheYear.has(entry)

  const shouldShowMarkerForEntry = (entry: PinEntry) => {
    return (
      mostRecentEntriesOfTheYear.has(entry) ||
      entry.type === 'education' ||
      entry.type === 'work' ||
      sortedEntries?.at(-1) === entry
    )
  }
</script>

<div class="flex flex-col gap-0 relative sm:ml-15">
  <div
    class={[
      'absolute z-0 left-2 -translate-x-1/2 inset-y-0 w-px bg-foreground-tertiary',
      'mask-[linear-gradient(to_bottom,transparent,var(--color-foreground-tertiary)_1rem,black_calc(100%-1rem),transparent)]',
    ]}
  ></div>
  {#each sortedEntries as pin (pin.description)}
    <div
      transition:fly={{ y: 20, duration: 600 }}
      animate:flip={{ duration: 600 }}
    >
      <TimelineEntry
        entry={pin}
        shouldShowMarker={shouldShowMarkerForEntry(pin)}
        shouldShowYear={isMostRecentEntryOfItsYear(pin)}
      ></TimelineEntry>
    </div>
  {/each}
</div>
