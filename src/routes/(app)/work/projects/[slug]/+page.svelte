<script lang="ts">
  import { goto } from '$app/navigation'
  import { asset, resolve } from '$app/paths'
  import Badge from '$lib/components/Badge/Badge.svelte'
  import Button from '$lib/components/Button/Button.svelte'
  import Markdown from '$lib/components/Markdown/Markdown.svelte'
  import PageTitle from '$lib/components/PageTitle/PageTitle.svelte'
  import ProgressIndicator from '$lib/components/ProgressIndicator/ProgressIndicator.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import Github from '~icons/iconoir/github'
  import Globe from '~icons/iconoir/internet'
  import { project } from '../../projects.remote.ts'
  import type { PageProps } from './$types'

  let { params }: PageProps = $props()
</script>

{#await project(params.slug)}
  <ProgressIndicator class="self-center-safe" tooltip="Loading project..."
  ></ProgressIndicator>
{:then projectDetails}
  <PageTitle
    title={projectDetails.name}
    breadcrumbs={[
      { icon: 'work', label: 'Work', onClick: () => goto(resolve('/work')) },
    ]}
  >
    {#snippet rightAccessory()}
      <div class="flex flex-row items-center gap-2 flex-1">
        {#if projectDetails.url}
          <Button
            variant="tertiary"
            Icon={Globe}
            href={projectDetails.url}
            openInNewTab
          ></Button>
        {/if}
        {#if projectDetails.githubUrl}
          <Button
            variant="tertiary"
            Icon={Github}
            href={projectDetails.githubUrl}
            openInNewTab
          ></Button>
        {/if}
        <Text type="caption" color="tertiary" class="ml-auto"
          >{projectDetails.date.getFullYear().toString()}</Text
        >
      </div>
    {/snippet}
  </PageTitle>

  <div
    class="grid grid-cols-[auto_1fr] sm:grid-cols-[auto_auto_1fr] items-center gap-y-2 sm:gap-y-0 gap-x-4 border-y border-border my-8 py-4"
  >
    <Text type="label" color="tertiary" class="order-1 col-span-1">Role</Text>
    <Text type="label" color="tertiary" class="order-3 sm:order-2 col-span-1"
      >For</Text
    >
    <Text type="label" color="tertiary" class="order-5 sm:order-3 col-span-1"
      >Stack</Text
    >
    <Text
      type="captionEmphasis"
      color="primary"
      class="order-2 sm:order-4 col-span-1">{projectDetails.role}</Text
    >
    <Text
      type="captionEmphasis"
      color="primary"
      class="order-4 sm:order-5 col-span-1">{projectDetails.for}</Text
    >
    <Text
      type="captionEmphasis"
      color="primary"
      class="order-6 sm:order-6 col-span-1"
      >{projectDetails.stack.join(', ')}</Text
    >
  </div>
  {#if projectDetails.asset}
    <enhanced:img
      src={asset(projectDetails.asset)}
      alt={projectDetails.name}
      class="w-full sm:w-4/5 mx-auto object-contain rounded-lg mb-8"
    />
  {/if}

  <Markdown content={projectDetails.content} />

  <div class="inline-flex flex-row flex-wrap gap-1 mt-8">
    {#each projectDetails.tags as tag, index (index)}
      <Badge tone="neutral">{tag}</Badge>
    {/each}
  </div>
{/await}
