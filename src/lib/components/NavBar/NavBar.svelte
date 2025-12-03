<script module lang="ts">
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
<script lang="ts">
  import AnimatedMenu from '$lib/assets/AnimatedMenu.svelte'

  import Button from '$lib/components/Button/Button.svelte'
  import NavBarItem from '$lib/components/NavBar/NavBarItem.svelte'
  import Logo from '~icons/assets/logo'

  let mobileMenuOpen = $state(false,)
</script>

<nav
  class={[
    'sticky top-0 z-50 w-full py-4 flex flex-row justify-center-safe items-center-safe ',
    'sm:*:flex-1 sm:top-4 sm:mt-8 sm:px-4 sm:first:mr-auto sm:last:ml-auto ',
  ]}
>
  <div class="mr-auto">
    <Button variant="headless" href="/">
      <Logo></Logo>
    </Button>
  </div>
  <div>
    <div class="hidden sm:flex flex-row gap-4 justify-around items-center-safe flex-nowrap">
      {#each         items as item (        item.title)}
        <NavBarItem destination={item.destination} title={item.title}></NavBarItem>
      {/each}
    </div>
  </div>
  <div class="ml-auto">
    <div class="block sm:hidden">
      <Button variant="headless" onclick={() => mobileMenuOpen = !mobileMenuOpen} ariaExpanded={mobileMenuOpen}>
        <AnimatedMenu bind:open={mobileMenuOpen} class="size-8"></AnimatedMenu>
      </Button>
    </div>
  </div>
</nav>
