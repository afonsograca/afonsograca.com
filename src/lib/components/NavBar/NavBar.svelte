<script lang="ts">
  import NavBarItem from '$lib/components/NavBar/NavBarItem.svelte'
  import Logo from '~icons/assets/logo'

  const items = [
    {
      destination: '/work',
      title: 'Work',
    },
    {
      destination: '/about',
      title: 'About',
    },
    {
      destination: '/contact',
      title: 'Contact',
    },
  ]
</script>

<nav
  class={[
    'sticky top-0 z-50 w-full flex flex-row justify-center-safe items-center-safe ',
    'sm:*:flex-1 sm:top-4 sm:mt-8 sm:py-4 sm:px-4 sm:first:mr-auto sm:last:ml-auto ',
  ]}
>
  <div class="mr-auto">
    <a href="/">
      <Logo class="size-12"></Logo>
    </a>
  </div>
  <div>
    <div class="hidden sm:flex flex-row gap-4 justify-around items-center-safe flex-nowrap">
      {#each         items as item (        item.title)}
        <NavBarItem destination={item.destination} title={item.title}></NavBarItem>
      {/each}
    </div>
  </div>
  <div class="ml-auto">
    <div class="block sm:hidden"></div>
  </div>
</nav>
