<script lang="ts">
  import { asset, resolve, } from '$app/paths'
  import Badge from '$lib/components/Badge/Badge.svelte'
  import Button from '$lib/components/Button/Button.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import type { Project, } from '$lib/copy/projects.ts'

  interface Props {
    project: Project
  }

  let { project, }: Props = $props()
</script>

<Button
  href={resolve(`/work/projects/${project.slug}`,)}
  class="flex flex-col sm:flex-row sm:not-last:border-b sm:border-border gap-3 sm:gap-0"
>
  <enhanced:img
    src={asset(project.asset,)}
    alt={project.name}
    class="object-contain h-50 hover:scale-105 hover:brightness-75 transition-all!"
  />
  <div class="flex flex-col gap-2 flex-1 sm:p-2">
    <Text type="title1">{project.name}</Text>
    <Text type="body">{project.description}</Text>
    <div class="inline-flex flex-row flex-wrap gap-1">
      {#each         project.tags as tag, index (        index)}
        <Badge tone="neutral">{tag}</Badge>
      {/each}
    </div>
  </div>
</Button>
