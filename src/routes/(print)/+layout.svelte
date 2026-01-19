<script lang="ts">
  import { page } from '$app/state'
  import Button from '$lib/components/Button/Button.svelte'
  import Download from '~icons/iconoir/download'
  import type { LayoutProps } from './$types'
  import { resolve } from '$app/paths'

  let { children }: LayoutProps = $props()
</script>

<div class="bg-background h-screen print:h-auto overflow-scroll">
  <main
    class="bg-white-l1 print:bg-transparent mx-auto max-w-[210mm] print:max-w-none"
  >
    {@render children?.()}
  </main>
  <div
    class={[
      'fixed sm:bottom-10 bottom-4 right-4 sm:right-10 2xl:right-1/2 2xl:translate-x-1/2 z-50 print:hidden',
      'flex flex-row gap-2',
    ]}
  >
    {#if page.route.id === '/(print)/cv'}
      <Button
        variant="secondary"
        size="large"
        href={resolve('/(print)/cv/simple')}>Go to simple CV</Button
      >
    {/if}
    <Button
      variant="primary"
      size="large"
      LeftIcon={Download}
      onclick={() => window.print()}>Save CV</Button
    >
  </div>
</div>

<!-- We need to duplicate this code in the head to ensure the theme is applied before the body is rendered -->
<!-- and prevent FOUC -->
<svelte:head>
  <script>
    const theme = localStorage.getItem('theme')
    document.documentElement.classList.toggle(
      'scheme-light',
      localStorage.theme === 'light',
    )
    document.documentElement.classList.toggle(
      'scheme-dark',
      localStorage.theme === 'dark',
    )
    document.documentElement.classList.toggle('scheme-light-dark', !theme)
  </script>
</svelte:head>

<style>
  @media print {
    @page {
      size: A4;
      margin: 0mm;
    }
  }
</style>
