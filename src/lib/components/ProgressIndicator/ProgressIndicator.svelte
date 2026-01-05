<script lang="ts">
  import { cx, } from '$lib/styles/cva'
  import type { SvelteHTMLElements, } from 'svelte/elements'
  import ProgressIndicator from '~icons/iconoir/system-restart'

  interface Props {
    class?: SvelteHTMLElements['div']['class']
    tooltip?: string | undefined
  }

  let { tooltip = undefined, ...props }: Props = $props()
</script>

<div
  class={cx('size-6', props.class,)}
  role="status"
  aria-live="polite"
  aria-label={tooltip}
>
  <ProgressIndicator
    class="size-full animate-spin fill-current [animation-duration:2s]"
    aria-hidden="true"
  ></ProgressIndicator>
</div>
