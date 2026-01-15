<script lang="ts">
  import type { LayoutProps } from './$types'
  import Error from './+error.svelte'
  import './layout.css'

  let { children }: LayoutProps = $props()
</script>

<svelte:boundary>
  {@render children?.()}
  <!-- {#snippet failed()}
    <Error />
  {/snippet} -->
</svelte:boundary>

<!-- <div class="block h-px bg-red w-full fixed inset-0 top-[50dvh]"></div> -->
<!-- <div class="block w-px bg-red h-full fixed inset-0 left-[50dvw]"></div> -->
