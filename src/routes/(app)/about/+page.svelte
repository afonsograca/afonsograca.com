<script module lang="ts">
  const options: Options<Mode> = [
    {
      value: 'prose',
      Icon: Prose,
    },
    {
      value: 'bullets',
      Icon: Bullets,
    },
    {
      value: 'pins',
      Icon: Pins,
    },
  ]
</script>

<script lang="ts">
  import { goto } from '$app/navigation'
  import { resolve } from '$app/paths'
  import { page } from '$app/state'
  import Button from '$lib/components/Button/Button.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import Toggle, {
    type Option,
    type Options,
  } from '$lib/components/Toggle/Toggle.svelte'
  import { SvelteURLSearchParams } from 'svelte/reactivity'
  import { fade } from 'svelte/transition'
  import Prose from '~icons/iconoir/edit'
  import Bullets from '~icons/iconoir/list'
  import Pins from '~icons/iconoir/map-pin'
  import Minus from '~icons/iconoir/minus'
  import Plus from '~icons/iconoir/plus'
  import type { PageProps } from './$types'
  import { getBulletPoints, getPins, getProse } from './about.remote.ts'
  import {
    type Length,
    LENGTH_SEARCH_PARAM,
    type Mode,
    MODE_SEARCH_PARAM,
  } from './searchParams.ts'
  import Timeline from './Timeline.svelte'

  const searchParams = new SvelteURLSearchParams(page.url.searchParams)
  let { data }: PageProps = $props()
  let mode = $derived(data.mode)
  let length = $derived(data.length)
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access -- false positive: types resolve correctly via +page.server.ts
  let modeOption = $derived(options.find(({ value }) => value === mode))

  let prose = $derived(getProse(length))
  let bulletPoints = $derived(getBulletPoints(length))
  let pins = $derived(getPins(length))

  const increaseLength = () => {
    if (length === 'long') return
    const newLength: Length = length === 'medium' ? 'long' : 'medium'
    searchParams.set(LENGTH_SEARCH_PARAM, newLength)
    void goto(`?${searchParams.toString()}`, {
      replaceState: true,
      noScroll: true,
    })
  }

  const decreaseLength = () => {
    if (length === 'short') return
    const newLength: Length = length === 'medium' ? 'short' : 'medium'
    searchParams.set(LENGTH_SEARCH_PARAM, newLength)
    void goto(`?${searchParams.toString()}`, {
      replaceState: true,
      noScroll: true,
    })
  }

  const handleModeChange = (newMode: Option<Mode>) => {
    searchParams.set(MODE_SEARCH_PARAM, newMode.value)
    void goto(`?${searchParams.toString()}`, {
      replaceState: true,
      noScroll: true,
    })
  }
</script>

<div class="flex flex-row justify-between items-center pb-4">
  <Toggle {options} bind:value={modeOption} onChange={handleModeChange}
  ></Toggle>
  <div class="flex flex-row gap-1">
    <Button
      variant="tertiary"
      Icon={Minus}
      disabled={length === 'short'}
      onclick={decreaseLength}
    ></Button>
    <Button
      variant="tertiary"
      Icon={Plus}
      disabled={length === 'long'}
      onclick={increaseLength}
    ></Button>
  </div>
</div>

{#if mode === 'prose'}
  <div in:fade={{ duration: 600 }}>
    {#each (await prose).split('\n') ?? [] as line, index (index)}
      <Text type="body" class="pt-2">{line}</Text>
    {/each}
    <Text type="body" class="pt-2">
      You can get a copy of my resume <Button
        variant="tertiary"
        display="inline"
        openInNewTab
        href={resolve('/cv')}>here</Button
      >.
    </Text>
  </div>
{/if}
{#if mode === 'bullets'}
  <ul class="list-disc list-outside ml-4 pt-2" in:fade={{ duration: 600 }}>
    {#each await bulletPoints as bulletPoint (bulletPoint)}
      <li class="not-last:pb-2"><Text type="body">{bulletPoint}</Text></li>
    {/each}
  </ul>
{/if}
{#if mode === 'pins'}
  <div in:fade={{ duration: 600 }}>
    <Timeline entries={await pins}></Timeline>
  </div>
{/if}
