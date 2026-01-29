<script lang="ts">
  import PageTitle from '$lib/components/PageTitle/PageTitle.svelte'
  import ProgressIndicator from '$lib/components/ProgressIndicator/ProgressIndicator.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { fly } from 'svelte/transition'
  import Project from './Project.svelte'
  import Talk from './Talk.svelte'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
  let { projects, upcomingTalks, pastTalks } = $derived(data)
</script>

<PageTitle title="Projects" icon="work"></PageTitle>
<Text type="body"
  >I've worked on a variety of projects, from small startups to large
  corporations. Of course, with a bunch of OSS projects along the way.</Text
>
<div
  transition:fly={{ y: 20, duration: 300 }}
  class="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 sm:gap-0 pt-2"
>
  {#each projects as project (project.slug)}
    <Project {project} />
  {/each}
</div>

<PageTitle title="Talks" icon="talks" class="pt-16"></PageTitle>
<Text type="body" class="pb-4"
  >Being part of the tech community sometimes means giving back to the
  community. Here are some of the talks I've given.</Text
>
<Text type="title1">Upcoming</Text>
{#each upcomingTalks as talk, index (index)}
  <Text type="body">{talk.title}</Text>
{:else}
  <Text type="body" class="pb-4">Nothing on the docket at the moment.</Text>
{/each}

<Text type="title1">Past</Text>
<div
  transition:fly={{ y: 20, duration: 300 }}
  class="flex flex-col gap-6 sm:gap-0 pt-2"
>
  {#each pastTalks as talk, index (index)}
    <Talk {talk} />
  {/each}
</div>
