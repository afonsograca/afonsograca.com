<script lang="ts">
  import type { LayoutProps, } from './$types'
  import Error from './+error.svelte'
  import './layout.css'

  let { children, }: LayoutProps = $props()
</script>

<svelte:boundary>
  {@render     children?.()}
  {#snippet failed()}
    <Error />
  {/snippet}
</svelte:boundary>

<!-- <div class="block h-px bg-black w-full absolute inset-0 top-[50dvh]"></div> -->
