<script lang="ts">
  import { asset, resolve } from '$app/paths'
  import Badge from '$lib/components/Badge/Badge.svelte'
  import Button from '$lib/components/Button/Button.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import type { Project } from '$lib/schemas/project.ts'
  import Github from '~icons/iconoir/github'
  import Globe from '~icons/iconoir/internet'

  interface Props {
    project: Project
  }

  let { project }: Props = $props()
</script>

<div
  class="group/row relative grid grid-cols-1 sm:grid-cols-subgrid sm:col-span-2 sm:not-last:border-b sm:border-border"
>
  <div class="col-span-1 h-50 overflow-hidden">
    {#if project.asset}
      <enhanced:img
        src={asset(project.asset)}
        alt={project.name}
        class="object-contain h-50 group-hover/row:scale-105 group-hover/row:brightness-75 transition-all!"
      />
    {/if}
  </div>
  <div class="col-span-1 flex flex-col gap-2 flex-1 sm:p-4 text-start">
    <div class="flex flex-row justify-between items-center">
      <Text type="title1">{project.name}</Text>
      <Text type="caption" color="tertiary"
        >{project.date.getFullYear().toString()}</Text
      >
    </div>
    <Text type="body">{project.description}</Text>
    <div class="inline-flex flex-row flex-wrap gap-1">
      {#each project.tags as tag, index (index)}
        <Badge tone="neutral">{tag}</Badge>
      {/each}
    </div>
    <Button
      variant="headless"
      display="contents"
      href={resolve(`/work/projects/${project.slug}`)}
      class="absolute inset-0"
    ></Button>
    <div class="inline-flex flex-row flex-wrap gap-2">
      {#if project.url}
        <Button
          variant="tertiary"
          Icon={Globe}
          href={project.url}
          openInNewTab
          external
        ></Button>
      {/if}
      {#if project.githubUrl}
        <Button
          variant="tertiary"
          Icon={Github}
          href={project.githubUrl}
          openInNewTab
          external
        ></Button>
      {/if}
    </div>
  </div>
</div>
