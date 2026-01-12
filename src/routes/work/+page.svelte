<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import Project from './Project.svelte'
  import { projects, } from './projects.remote.ts'
  import Talk from './Talk.svelte'
  import { pastTalks, upcomingTalks, } from './talks.remote.ts'

  let pastTalksList = $derived(await pastTalks(),)
</script>

<Text type="largeTitle">Projects</Text>
<Text type="body"
>I've worked on a variety of projects, from small startups to large corporations. Of course, with a bunch of OSS
  projects along the way.</Text>

<div class="flex flex-col gap-6 sm:gap-0 pt-2">
  {#each     await projects() as project, index (    index)}
    <Project {project} />
  {/each}
</div>
<Text type="largeTitle" class="pt-6">Talks</Text>
<Text type="body" class="pb-4"
>Being part of the tech community sometimes means giving back to the community. Here are some of the talks I've
  given.</Text>
<Text type="title1">Upcoming</Text>
{#each   await upcomingTalks() as talk, index (  index)}
  <Text type="body">{talk.title}</Text>
{:else}
  <Text type="body" class="pb-4">Nothing on the docket at the moment.</Text>
{/each}

<Text type="title1">Past</Text>
<div class="flex flex-col gap-6 sm:gap-0 pt-2">
  {#each     pastTalksList as talk, index (    index)}
    <Talk {talk} />
  {/each}
</div>
