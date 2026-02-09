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

  let mobileMenu: HTMLElement
  let mobileMenuOpen = $state(false)
  let shouldAnimate = $state(false)
  let isScrolling = $state(false)
  $effect(() => {
    if (typeof window !== 'undefined') {
      shouldAnimate = true
    }
  })
  const toggleMobileMenu = (event: ToggleEvent) => {
    mobileMenuOpen = event.newState === 'open'
  }
  const closeMobileMenu = () => {
    mobileMenu?.hidePopover()
  }
</script>

<svelte:window
  onscroll={() => {
    isScrolling = true
  }}
  onscrollend={() => {
    isScrolling = false
  }}
/>

<div
  class={[
    'sticky top-0 z-50 w-full bg-inherit',
    'sm:bg-transparent pointer-events-none sm:nav-bar-position',
    '[anchor-name:--nav-bar-top-bar] sm:[anchor-name:none]',
  ]}
>
  <nav
    aria-label="Desktop menu"
    class={[
      // Smooth interpolation of the nav bar's properties
      shouldAnimate ?
        'sm:transition-[--nav-bar-scroll-position-lerp,--nav-bar-pseudo-position-lerp] sm:delay-100 sm:duration-150 sm:ease-linear'
      : '',

      // Element
      'py-4 flex flex-row justify-center-safe items-center-safe pointer-events-auto',
      'sm:*:flex-1 sm:relative sm:mx-auto sm:min-w-[550px]',
      `sm:max-w-[calc(100%-var(--nav-bar-scroll-position-lerp)*40%)]`,
      `sm:mt-[calc(40px-var(--nav-bar-scroll-position-lerp)*16px)]`,
      `sm:rounded-[calc(var(--nav-bar-scroll-position-lerp)*75px)]`,
      `sm:px-[calc(var(--nav-bar-scroll-position-lerp)*24px)]`,
    ]}
  >
    <div
      class={[
        'hidden sm:block',
        'sm:absolute sm:inset-0 sm:pointer-events-none sm:rounded-inherit sm:border sm:border-solid sm:-z-10',
        'sm:bg-surface/[calc(var(--nav-bar-pseudo-position-lerp)*10%)]',
        'sm:border-border/[calc(var(--nav-bar-pseudo-position-lerp)*15%)]',
        'sm:shadow-nav-bar-before',
        'sm:nav-bar-backdrop-light dark:sm:nav-bar-backdrop-dark',
      ]}
    ></div>

    <div
      class={[
        'hidden sm:block sm:isolate',
        'sm:absolute sm:inset-0 sm:pointer-events-none sm:rounded-inherit sm:z-10',
      ]}
    >
      <div
        class={[
          'size-full rounded-inherit',
          'dark:sm:mix-blend-screen',
          'sm:shadow-nav-bar-after',
          'sm:opacity-[calc(var(--nav-bar-pseudo-position-lerp)*0.55)] dark:sm:opacity-[calc(var(--nav-bar-pseudo-position-lerp)*0.9)]',
          'sm:bg-[radial-gradient(120%_120%_at_10%_0%,color-mix(in_oklch,var(--color-white-l1)_calc(var(--nav-bar-pseudo-position-lerp)*18%),transparent),color-mix(in_oklch,var(--color-white-l1)_0%,transparent)_calc(var(--nav-bar-pseudo-position-lerp)*55%)),radial-gradient(120%_120%_at_90%_100%,color-mix(in_oklch,var(--color-white-l1)_calc(var(--nav-bar-pseudo-position-lerp)*10%),transparent),color-mix(in_oklch,var(--color-white-l1)_0%,transparent)_calc(var(--nav-bar-pseudo-position-lerp)*55%))]',
        ]}
      ></div>
    </div>

    <div class="flex mr-auto">
      <Button
        variant="headless"
        href="/"
        class="hover:scale-105 transition-[scale]!"
        onclick={closeMobileMenu}
      >
        <Logo></Logo>
      </Button>
    </div>
    <div>
      <div
        class={[
          'group/nav-bar-items',
          'sm:isolate sm:relative hidden sm:flex',
          'flex-row gap-4 justify-around items-center-safe flex-nowrap',
        ]}
      >
        <div
          class={[
            'hidden sm:block sm:absolute',
            'sm:bg-border/80 dark:sm:bg-border/40 sm:rounded-full',
            'sm:[position-anchor:--nav-bar-item-hover]',
            'sm:w-[calc(anchor-size(--nav-bar-item-hover)-1rem)] sm:h-[calc(anchor-size(--nav-bar-item-hover)-0.25rem)]',
            'sm:left-[calc(anchor(--nav-bar-item-hover_left)+0.5rem)] sm:top-[calc(anchor(--nav-bar-item-hover_top)+0.125rem)]',
            shouldAnimate && !isScrolling ?
              'sm:transition-[left,width] sm:duration-300 sm:ease-in-out'
            : '',
          ]}
        ></div>
        <div
          class={[
            'hidden sm:block sm:absolute',
            'sm:bg-border sm:rounded-full',
            `sm:before:content-[''] sm:before:absolute sm:before:pointer-events-none sm:before:inset-0 sm:before:rounded-full`,
            'sm:before:shadow-concave-light dark:sm:before:shadow-concave-dark sm:before:mix-blend-luminosity',

            'sm:[position-anchor:--nav-bar-item-selected]',
            'sm:w-[calc(anchor-size(--nav-bar-item-selected)-1rem)] sm:h-[calc(anchor-size(--nav-bar-item-selected)-0.25rem)]',
            'sm:left-[calc(anchor(--nav-bar-item-selected_left)+0.5rem)] sm:top-[calc(anchor(--nav-bar-item-selected_top)+0.125rem)]',

            shouldAnimate && !isScrolling ?
              'sm:transition-[left,width] sm:duration-300 sm:ease-in-out'
            : '',
          ]}
        ></div>
        {#each items as item (item.title)}
          <NavBarItem href={item.destination} align="center"
            >{item.title}</NavBarItem
          >
        {/each}
      </div>
    </div>
    <div class="ml-auto">
      <div class="block sm:hidden">
        <Button variant="headless" popovertarget="mobile-menu">
          <AnimatedMenu bind:open={mobileMenuOpen} class="size-8"
          ></AnimatedMenu>
        </Button>
      </div>
    </div>
  </nav>
</div>
<nav
  bind:this={mobileMenu}
  popover
  id="mobile-menu"
  aria-label="Mobile menu"
  ontoggle={toggleMobileMenu}
  class={[
    'sm:hidden',
    '[position-anchor:--nav-bar-top-bar] sm:[position-anchor:none]',
    'fixed size-auto inset-x-0 bottom-0 top-[anchor(--nav-bar-top-bar_bottom)]',
    'bg-inherit px-4 pt-8 z-100 pointer-events-auto sm:pointer-events-none',
    'starting:open:translate-y-full translate-y-full',
    'open:flex open:translate-y-0',
    'flex-col gap-4',
    'transition-[display,overlay,translate] transition-discrete duration-600 ease-out',
  ]}
>
  {#each items as item (item.title)}
    <NavBarItem
      href={item.destination}
      class="text-start"
      onclick={closeMobileMenu}
    >
      {item.title}
    </NavBarItem>
  {/each}
</nav>
