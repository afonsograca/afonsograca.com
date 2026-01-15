<script lang="ts">
  import { asset } from '$app/paths'
  import A4 from '$lib/components/A4/A4.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import type { Icon } from '$lib/utils/types.ts'
  import Github from '~icons/iconoir/github'
  import Education from '~icons/iconoir/graduation-cap'
  import Web from '~icons/iconoir/internet'
  import Linkedin from '~icons/iconoir/linkedin'
  import Email from '~icons/iconoir/mail'
  import Phone from '~icons/iconoir/phone'
  import Profile from '~icons/iconoir/profile-circle'
  import Employment from '~icons/iconoir/suitcase'

  import { cvRemote } from '../cv.remote.ts'

  let cv = $derived(cvRemote())
</script>

{#snippet section(title: string, Icon: Icon)}
  <div class="flex flex-row items-center gap-2 pt-4">
    <Icon class="size-5 mb-1 shrink-0 text-black-l1" />
    <Text type="title1" class="text-black-l1">{title}</Text>
  </div>
{/snippet}

{#snippet info(Icon: Icon, text: string)}
  <div class="flex flex-row items-center gap-1">
    <Icon class="size-4 text-black-l1" />
    <Text type="bodySmall" class="text-black-l1" inline>{text}</Text>
  </div>
{/snippet}
{#await cv then cv}
  <A4>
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
          {@render info(Email, cv.email)}
          {@render info(Phone, cv.phone)}
          {@render info(Web, cv.website)}
          {@render info(Linkedin, cv.linkedin)}
          {@render info(Github, cv.github)}
        </div>
      </div>
    </div>
    {@render section('Profile', Profile)}
    <Text type="bodySmall" class="text-black-l1">{cv.profile}</Text>
    {@render section('Employment History', Employment)}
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
    {@render section('Education', Education)}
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
