<script lang="ts">
  import { asset } from '$app/paths'
  import A4 from '$lib/components/A4/A4.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import Education from '~icons/iconoir/graduation-cap'
  import Overview from '~icons/iconoir/profile-circle'
  import Employment from '~icons/iconoir/suitcase'
  import { cvRemote } from './cv.remote.ts'
  import Heading from './Heading.svelte'
  import Info from './Info.svelte'
  import Timeline from './Timeline.svelte'
  import TimelineEntry from './TimelineEntry.svelte'
  import { hydratable } from 'svelte'

  let cv = $derived(cvRemote())
  let now = hydratable('ag_now', () => new Date())
</script>

<svelte:head>
  <title>{cv.current?.name} {now.getFullYear().toString()} CV</title>
</svelte:head>

{#await cv then cv}
  <A4 class="flex flex-col">
    <div class="flex flex-row gap-4 mb-4">
      <enhanced:img
        src={asset(cv.photo)}
        alt={cv.name}
        class={[
          'size-54 mr-5 rounded-full',
          'print:size-[48mm] print:mr-[14mm]',
        ]}
      />
      <div class="flex flex-col">
        <Text type="largeTitle" class="text-black-l1">{cv.name}</Text>
        <Text type="subhead" class="text-black-l1">{cv.tagline}</Text>
        <Text type="bodySmall" class="text-black-l1 mt-2">{cv.profile}</Text>
      </div>
    </div>
    <div class="flex-1 grid grid-cols-4">
      <div class="col-span-1 flex flex-col">
        <div class="flex flex-col">
          <Heading title="Overview" Icon={Overview} />
          <Text type="bodySmall" class="text-black-l1">
            <strong>Born:</strong>
            {cv.dateOfBirth.toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
          <Text type="bodySmall" class="text-black-l1">
            <strong>From:</strong>
            {cv.origin}
          </Text>
          <Text type="bodySmall" class="text-black-l1">
            <strong>Currently in:</strong>
            {cv.currentLocation}
          </Text>
        </div>
      </div>
      <div class="col-span-3">
        <Timeline>
          <TimelineEntry>
            <Heading title="Employment" Icon={Employment} />
          </TimelineEntry>
          {#each cv.employmentHistory as employment, index (index)}
            <TimelineEntry color={employment.tint}>
              <div class="flex flex-col flex-1">
                <div class="flex flex-row justify-between items-center">
                  <Text type="footnote" class="text-black-l1"
                    ><strong>{employment.position}</strong></Text
                  >
                  <Text type="legal" class="text-grey-d1">
                    {employment.from.getFullYear().toString()} &ndash; {employment.to
                      ?.getFullYear()
                      .toString() || 'Present'}
                  </Text>
                </div>
                <Text type="caption" class="text-black-l1">
                  <strong>{employment.company}</strong> - {employment.location}
                </Text>
                {#if employment.about}
                  {#each employment.about as about, index (index)}
                    <Text type="legal" class="text-black-l1">{about}</Text>
                  {/each}
                {/if}
              </div>
            </TimelineEntry>
          {/each}
          <TimelineEntry>
            <Heading title="Education" Icon={Education} />
          </TimelineEntry>
          {#each cv.education as education, index (index)}
            <TimelineEntry color={education.tint}>
              <div class="flex flex-col flex-1">
                <div class="flex flex-row justify-between items-center">
                  <Text type="footnote" class="text-black-l1"
                    ><strong>{education.degree}</strong></Text
                  >
                  <Text type="legal" class="text-grey-d1">
                    {education.from.getFullYear().toString()} &ndash; {education.to
                      ?.getFullYear()
                      .toString() || 'Present'}
                  </Text>
                </div>

                <Text type="caption" class="text-black-l1">
                  {education.institution} - {education.location}
                </Text>
              </div>
            </TimelineEntry>
          {/each}
        </Timeline>
      </div>
    </div>
    <div
      class="flex flex-row bg-grey-l2 mt-4 -mx-8 -mb-8 p-4 gap-10 print:gap-20 justify-between"
    >
      <enhanced:img
        src={asset('/favicons/favicon.svg')}
        alt="logo"
        class="size-15"
      />
      <div class="flex flex-row gap-x-4 flex-wrap justify-end">
        <Info type="email" text={cv.email} />
        <Info type="phone" text={cv.phone} />
        <Info type="website" text={cv.website} />
        <Info type="linkedin" text={cv.linkedin} />
        <Info type="github" text={cv.github} />
      </div>
    </div>
  </A4>
{/await}

<style>
  @media print {
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
  }
</style>
