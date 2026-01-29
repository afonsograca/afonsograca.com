<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import type { App } from '$app/types'

  interface Props {
    status?: number
    message?: string
    body?: App.Error
  }

  let { status = undefined, message = undefined }: Props = $props()
</script>

<div
  class="flex-1 flex flex-col items-center-safe pt-[11dvh] sm:pt-[15dvh] gap-2 sm:gap-3"
>
  {#if status}
    <Text type="hero">{status}</Text>
  {/if}
  {#if message}
    <Text type="subhead">{message}</Text>
  {/if}
</div>
