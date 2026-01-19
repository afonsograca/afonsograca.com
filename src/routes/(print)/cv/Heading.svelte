<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import type { Icon as IconType } from '$lib/utils/types.ts'

  interface Props {
    title: string
    Icon: IconType
  }

  let { title, Icon }: Props = $props()
</script>

<div class="flex flex-row items-center gap-2 pt-4">
  <Icon class="size-5 mb-1 shrink-0 text-black-l1" />
  <Text type="title1" class="text-black-l1">{title}</Text>
</div>
