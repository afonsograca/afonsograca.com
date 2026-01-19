<script lang="ts">
  import { asset } from '$app/paths'
  import A4 from '$lib/components/A4/A4.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { hydratable } from 'svelte'
  import Education from '~icons/iconoir/graduation-cap'
  import Profile from '~icons/iconoir/profile-circle'
  import Employment from '~icons/iconoir/suitcase'
  import { cvRemote } from '../cv.remote.ts'
  import Heading from '../Heading.svelte'
  import Info from '../Info.svelte'

  let cv = $derived(cvRemote())
  let now = hydratable('ag_now', () => new Date())
</script>

<svelte:head>
  <title>{cv.current?.name} {now.getFullYear().toString()} CV - Simple</title>
</svelte:head>

{#await cv then cv}
  <A4 class="print:p-[13mm]">
    <div class="flex flex-row gap-4 pb-4 mb-4 border-black-l1 border-b-2">
      <enhanced:img
        src={asset('/images/cv/photo.jpg')}
        alt={cv.name}
        class="size-30 rounded-full"
      />
      <div class="flex flex-col">
        <Text type="largeTitle" class="text-black-l1">{cv.name}</Text>
        <Text type="subhead" class="text-black-l1">{cv.tagline}</Text>
        <div class="flex flex-row flex-wrap gap-x-2">
          <Info type="email" text={cv.email} />
          <Info type="phone" text={cv.phone} />
          <Info type="website" text={cv.website} />
          <Info type="linkedin" text={cv.linkedin} />
          <Info type="github" text={cv.github} />
        </div>
      </div>
    </div>
    <Heading title="Profile" Icon={Profile} />
    <Text type="bodySmall" class="text-black-l1">{cv.profile}</Text>
    <Heading title="Employment History" Icon={Employment} />
    <div class="flex flex-col gap-2">
      {#each cv.employmentHistory as employment, index (index)}
        <div class="flex flex-col gap-0.5">
          <div class="flex flex-row justify-between items-center">
            <Text type="callout" class="text-black-l1"
              >{employment.position}</Text
            >
            <Text type="caption" class="text-grey-d1">
              {employment.from.getFullYear().toString()} &ndash; {employment.to
                ?.getFullYear()
                .toString() || 'Present'}
            </Text>
          </div>
          <Text type="bodySmall" class="text-black-l1">
            <strong>{employment.company}</strong> - {employment.location}
          </Text>
          {#if employment.about}
            <ul class="list-disc list-outside ml-4">
              {#each employment.about as about, index (index)}
                <li>
                  <Text type="bodySmall" class="text-black-l1">{about}</Text>
                </li>
              {/each}
            </ul>
          {/if}
        </div>
      {/each}
    </div>
    <Heading title="Education" Icon={Education} />
    <div class="flex flex-col gap-2">
      {#each cv.education as education, index (index)}
        <div class="flex flex-col gap-0.5">
          <div class="flex flex-row justify-between items-center">
            <Text type="callout" class="text-black-l1">{education.degree}</Text>
            <Text type="caption" class="text-grey-d1">
              {education.from.getFullYear().toString()} &ndash; {education.to
                ?.getFullYear()
                .toString() || 'Present'}
            </Text>
          </div>
          <Text type="legal" class="text-black-l1">
            <strong>{education.institution}</strong> - {education.location}
          </Text>
        </div>
      {/each}
    </div>
  </A4>
{/await}
