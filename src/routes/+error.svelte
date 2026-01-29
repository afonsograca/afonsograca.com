<script lang="ts">
  import Error from '$lib/components/Error/Error.svelte'
  import { errorMessageByStatus } from '$lib/copy/errors.ts'

  import { page } from '$app/state'
  let message = $derived(errorMessageByStatus(page.status))
</script>

<Error status={page.status} {message} />
