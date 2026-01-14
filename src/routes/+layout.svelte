<script lang="ts">
  import Link from '$lib/components/Link/Link.svelte'
  import NavBar from '$lib/components/NavBar/NavBar.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import Github from '~icons/iconoir/github'
  import Linkedin from '~icons/iconoir/linkedin'
  import Twitter from '~icons/iconoir/twitter'
  import type { LayoutProps, } from './$types'
  import Error from './+error.svelte'
  import './layout.css'
  import ThemeToggle from './ThemeToggle.svelte'

  let { children, }: LayoutProps = $props()
  let currentDate = new Date()
</script>

<svelte:boundary>
  <div
    class={[
      'bg-background min-h-screen flex flex-col items-stretch',
      'transition-colors ease-in-out duration-300 [&_:not(path)]:transition-colors [&_:not(path)]:ease-ease-in-out [&_:not(path)]:duration-300',
      'xl:*:max-w-7xl xl:*:mx-auto *:px-4 2xl:*:px-0',
    ]}
  >
    <NavBar />
    <main class="relative flex-1 w-full flex flex-col items-stretch pt-[10dvh]">
      {@render         children?.()}
    </main>
    <footer
      class={[
        'w-full px-4 flex flex-row flex-wrap justify-between items-center-safe gap-y-4 pt-4 pb-8',
        'sm:flex-nowrap sm:justify-center-safe sm:pt-9 sm:pb-16 sm:*:flex-1',
        '2xl:px-0',
      ]}
    >
      <div class="flex justify-center-safe sm:justify-start sm:mr-auto basis-full sm:basis-auto">
        <ThemeToggle />
      </div>
      <Text type="footnote" class="sm:text-center">&copy; 2014-{currentDate.getFullYear()} Afonso Graça</Text>
      <div class="flex flex-row gap-2 justify-center-safe sm:justify-end-safe sm:ml-auto">
        <Link href="https://www.linkedin.com/in/afonsograca/" openInNewTab>
          <Linkedin class="size-5"></Linkedin>
        </Link>
        <Link href="https://github.com/afonsograca" openInNewTab>
          <Github class="size-5"></Github>
        </Link>
        <Link href="https://x.com/AfonsoGraca" openInNewTab>
          <Twitter class="size-5"></Twitter>
        </Link>
      </div>
    </footer>
  </div>
  <!-- {#snippet failed()}
    <Error />
  {/snippet} -->
</svelte:boundary>

<!-- <div class="block h-px bg-black w-full absolute inset-0 top-[50dvh]"></div> -->
