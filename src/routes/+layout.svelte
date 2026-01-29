<script lang="ts">
  import { browser, dev } from '$app/environment'
  import { afterNavigate } from '$app/navigation'
  import type { LayoutProps } from './$types'
  import Error from './+error.svelte'
  import './layout.css'

  let { children }: LayoutProps = $props()

  afterNavigate(() => {
    if (browser) {
      window.rybbit?.pageview()
    }
  })
</script>

<svelte:head>
  {#if !dev}
    <script
      src="https://app.rybbit.io/api/script.js"
      data-site-id="dcae81a62632"
      defer
    ></script>
    <script
      data-goatcounter="/api/goatcounter/count"
      src="/api/goatcounter/script"
      async
    ></script>
  {/if}
</svelte:head>

<svelte:boundary>
  {@render children?.()}
  {#snippet failed()}
    <Error />
  {/snippet}
</svelte:boundary>

<!-- <div class="block h-px bg-red w-full fixed inset-0 top-[50dvh]"></div> -->
<!-- <div class="block w-px bg-red h-full fixed inset-0 left-[50dvw]"></div> -->
