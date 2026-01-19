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

  const NAV_BAR_TRANSITION_THRESHOLD = 150
  const NAV_BAR_TINT_DELAY = 0.667
</script>

<script lang="ts">
  import AnimatedMenu from '$lib/assets/AnimatedMenu.svelte'

  import Button from '$lib/components/Button/Button.svelte'
  import NavBarItem from '$lib/components/NavBar/NavBarItem.svelte'
  import { untrack } from 'svelte'
  import { MediaQuery } from 'svelte/reactivity'
  import Logo from '~icons/assets/logo'

  const desktopBreakpoint = new MediaQuery('(min-width: 640px)')
  let mobileMenuOpen = $state(false)
  let navBarHeight = $state(0)
  let scrollY: number | undefined = $state<number>()
  let navBarAnimationProgress = $derived(
    desktopBreakpoint.current ?
      Math.min((scrollY ?? 0) / NAV_BAR_TRANSITION_THRESHOLD, 1)
    : 0,
  )
  let delayedProgress = $derived(
    Math.max(
      0,
      (navBarAnimationProgress - NAV_BAR_TINT_DELAY) / (1 - NAV_BAR_TINT_DELAY),
    ),
  )
  let maxWidth = $derived(100 - navBarAnimationProgress * 40)
  let radius = $derived(navBarAnimationProgress * 9999)
  let bgOpacity = $derived(delayedProgress * 10)
  let blur = $derived(delayedProgress * 8)
  let paddingX = $derived(navBarAnimationProgress * 24)
  let marginTop = $derived(40 - navBarAnimationProgress * 16)
  let borderOpacity = $derived(delayedProgress * 15)
  let shadowOpacity = $derived(delayedProgress * 10)
  let saturation = $derived(100 + delayedProgress * 20)
  let innerHighlightOpacity = $derived(delayedProgress * 12)
  let innerShadowOpacity = $derived(delayedProgress * 8)
  let noiseOpacity = $derived(delayedProgress * 0.04)

  $effect.pre(() => {
    untrack(() => {
      if (!desktopBreakpoint.current) return
      navBarAnimationProgress = Math.min(
        window.scrollY / NAV_BAR_TRANSITION_THRESHOLD,
        1,
      )
    })
  })
</script>

<svelte:window bind:scrollY />

<div
  class="sticky top-0 z-50 w-full bg-inherit sm:bg-transparent pointer-events-none"
>
  <nav
    bind:clientHeight={navBarHeight}
    class={[
      'py-4 flex flex-row justify-center-safe items-center-safe',
      'sm:*:flex-1 sm:relative sm:mx-auto sm:min-w-[550px]',
      'sm:transition-all! duration-150! ease-out!',
      'sm:max-w-(--animate-max-w) sm:mt-(--animate-mt) sm:px-(--animate-px) sm:rounded-(--animate-rounded)',
      'sm:bg-(--animate-bg) sm:backdrop-blur-(--animate-backdrop) sm:backdrop-saturate-(--animate-saturation)',
      'sm:border sm:border-solid sm:border-(--animate-border)',
      'sm:shadow-(--animate-shadow)',
      'pointer-events-auto',
    ]}
    style="--animate-max-w: {maxWidth}%; --animate-mt: {marginTop}px; --animate-px: {paddingX}px; --animate-rounded: {radius}px; --animate-bg: color-mix(in oklch, var(--color-surface) {bgOpacity}%, transparent); --animate-backdrop: {blur}px; --animate-saturation: {saturation}%; --animate-border: color-mix(in oklch, var(--color-border) {borderOpacity}%, transparent); --animate-shadow: 0 4px 24px color-mix(in oklch, var(--color-black) {shadowOpacity}%, transparent), inset 0 1px 0 0 color-mix(in oklch, var(--color-white) {innerHighlightOpacity}%, transparent), inset 0 -1px 0 0 color-mix(in oklch, var(--color-black) {innerShadowOpacity}%, transparent)"
  >
    <div
      class="hidden sm:block absolute inset-0 rounded-inherit pointer-events-none mix-blend-overlay"
      style="opacity: {noiseOpacity}; background-image: url(&quot;data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E&quot;);"
    ></div>
    <div class="flex mr-auto">
      <Button
        variant="headless"
        href="/"
        class="hover:scale-105 transition-[scale]!"
        onclick={() => (mobileMenuOpen = false)}
      >
        <Logo></Logo>
      </Button>
    </div>
    <div>
      <div
        class="hidden sm:flex flex-row gap-4 justify-around items-center-safe flex-nowrap"
      >
        {#each items as item (item.title)}
          <NavBarItem href={item.destination}>{item.title}</NavBarItem>
        {/each}
      </div>
    </div>
    <div class="ml-auto">
      <div class="block sm:hidden">
        <Button
          variant="headless"
          onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
          ariaExpanded={mobileMenuOpen}
        >
          <AnimatedMenu bind:open={mobileMenuOpen} class="size-8"
          ></AnimatedMenu>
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
    <div class="flex flex-col gap-4 items-start">
      {#each items as item (item.title)}
        <NavBarItem
          href={item.destination}
          onclick={() => (mobileMenuOpen = false)}>{item.title}</NavBarItem
        >
      {/each}
    </div>
  </div>
</div>
