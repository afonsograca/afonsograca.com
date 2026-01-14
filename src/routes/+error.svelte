<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import { errorMessageByStatus, } from '$lib/copy/errors.ts'

  import { page, } from '$app/state'
  let message = $derived(errorMessageByStatus(page.status,),)

  $inspect(page.error,).with(console.error,)
</script>
<div class="flex-1 flex flex-col items-center-safe pt-[11dvh] sm:pt-[15dvh] gap-2 sm:gap-3">
  <Text type="hero">{page.status}</Text>
  <Text type="subhead">{message}</Text>
</div>
