<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import type { LayoutProps, } from './$types'
  import './layout.css'
  import ThemeToggle from './ThemeToggle.svelte'

  let { children, }: LayoutProps = $props()
  let currentDate = new Date()
</script>

<div
  class={[
    'bg-background min-h-screen flex flex-col items-stretch',
    'transition-colors ease-in-out duration-300 [&_:not(path)]:transition-colors [&_:not(path)]:ease-ease-in-out [&_:not(path)]:duration-300',
  ]}
>
  <main class="relative flex-1 w-full sm:max-w-7xl xl:mx-auto flex flex-col items-stretch">
    {@render       children?.()}
  </main>
  <footer
    class={[
      'w-full px-4 flex flex-col justify-center-safe items-center-safe gap-y-4 pt-4 pb-8',
      'sm:flex-row sm:pt-5 sm:pb-16 sm:first:mr-auto sm:last:ml-auto sm:*:flex-1',
      'xl:mx-auto xl:max-w-7xl 2xl:px-0',
    ]}
  >
    <div class="flex">
      <ThemeToggle />
    </div>
    <Text type="footnote" class="sm:text-center">&copy; 2014-{currentDate.getFullYear()} Afonso Graça</Text>
    <div class="hidden sm:block"></div>
  </footer>
</div>
