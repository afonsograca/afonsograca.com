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
  let navBarHeight = $state(0,)
</script>

<div
  class={[
    'sticky top-0 z-50 w-full bg-inherit',
  ]}
>
  <nav
    bind:clientHeight={navBarHeight}
    class={[
      'py-4 flex flex-row justify-center-safe items-center-safe',
      'sm:*:flex-1 sm:top-4 sm:mt-8',
    ]}
  >
    <div class="flex mr-auto">
      <Button
        variant="headless"
        href="/"
        class="hover:scale-105 transition-[scale]!"
        onclick={() => mobileMenuOpen = false}
      >
        <Logo></Logo>
      </Button>
    </div>
    <div>
      <div class="hidden sm:flex flex-row gap-4 justify-around items-center-safe flex-nowrap">
        {#each           items as item (          item.title)}
          <NavBarItem href={item.destination}>{item.title}</NavBarItem>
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
  <div
    class={[
      'fixed inset-x-0 px-4 pt-8 bottom-0 top-(--nav-height) bg-inherit transition-transform! duration-600! ease-out! sm:hidden',
      mobileMenuOpen ? 'translate-y-0' : 'translate-y-full',
    ]}
    style={`--nav-height: ${navBarHeight}px`}
  >
    <div
      class="flex flex-col gap-4 items-start"
    >
      {#each         items as item (        item.title)}
        <NavBarItem href={item.destination} onclick={() => mobileMenuOpen = false}>{item.title}</NavBarItem>
      {/each}
    </div>
  </div>
</div>
