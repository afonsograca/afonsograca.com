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

  import { asset } from '$app/paths'
  import Button from '$lib/components/Button/Button.svelte'
  import NavBarItem from '$lib/components/NavBar/NavBarItem.svelte'
  import Logo from '~icons/assets/logo'

  let mobileMenuOpen = $state(false)
  let navBarHeight = $state(0)
  let shouldAnimate = $state(false)
  $effect(() => {
    if (typeof window !== 'undefined') {
      shouldAnimate = true
    }
  })
</script>

<div
  class="sticky top-0 z-50 w-full bg-inherit sm:bg-transparent pointer-events-none
  sm:nav-bar-position"
>
  <nav
    bind:clientHeight={navBarHeight}
    class={[
      // Smooth interpolation of the nav bar's properties
      shouldAnimate ?
        'sm:transition-[var(--nav-bar-scroll-position-lerp),var(--nav-bar-pseudo-position-lerp)]! sm:ease-out!'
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
    <svg color-interpolation-filters="sRGB" class="hidden">
      <defs>
        <filter id="nav-bar-displacement">
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="1"
            result="blurred_source"
          />
          <feImage
            href={asset('/images/distortion.png')}
            x="0"
            y="0"
            width={768}
            height={80}
            result="displacement_map"
          />

          <feDisplacementMap
            in="blurred_source"
            in2="displacement_map"
            scale="55"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          <feColorMatrix
            in="displaced"
            type="saturate"
            values="50"
            result="displaced_saturated"
          />
          <feImage
            href={asset('/images/specular.png')}
            x="0"
            y="0"
            width={768}
            height={80}
            result="specular_layer"
          />
          <feGaussianBlur
            in="specular_layer"
            stdDeviation="1"
            result="specular_layer_blurred"
          />
          <feComposite
            in="displaced_saturated"
            in2="specular_layer_blurred"
            operator="in"
            result="specular_saturated"
          />
          <feBlend in="specular_saturated" in2="displaced" mode="normal" />
        </filter>
      </defs>
    </svg>

    <div
      class={[
        'hidden sm:block',
        'sm:absolute sm:inset-0 sm:pointer-events-none sm:rounded-[inherit] sm:border sm:border-solid sm:-z-10',
        'sm:bg-surface/[calc(var(--nav-bar-pseudo-position-lerp)*10%)]',
        'sm:border-border/[calc(var(--nav-bar-pseudo-position-lerp)*15%)]',
        'sm:shadow-nav-bar-before',
        'sm:nav-bar-backdrop-light',
        'dark:sm:nav-bar-backdrop-dark',
      ]}
    ></div>

    <div
      class={[
        'hidden sm:block sm:isolate',
        'sm:absolute sm:inset-0 sm:pointer-events-none sm:rounded-[inherit] sm:z-10',
      ]}
    >
      <div
        class={[
          'size-full rounded-[inherit]',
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
        onclick={() => (mobileMenuOpen = false)}
      >
        <Logo></Logo>
      </Button>
    </div>
    <div>
      <div
        class="hidden sm:flex flex-row gap-4 justify-around items-center-safe flex-nowrap isolate"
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
      'pointer-events-auto sm:pointer-events-none',
      mobileMenuOpen ? 'translate-y-0' : 'translate-y-full',
    ]}
    style={`--nav-height: ${navBarHeight}px`}
  >
    <div class="flex flex-col gap-4">
      {#each items as item (item.title)}
        <NavBarItem
          href={item.destination}
          class="text-start"
          onclick={() => {
            mobileMenuOpen = false
          }}>{item.title}</NavBarItem
        >
      {/each}
    </div>
  </div>
</div>
