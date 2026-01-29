<script module lang="ts">
  const THEME = 'theme'
  type Theme = 'light' | 'system' | 'dark'
  const themeOptions: Options<Theme> = [
    {
      value: 'light',
      Icon: Light,
    },
    {
      value: 'system',
      Icon: System,
    },
    {
      value: 'dark',
      Icon: Dark,
    },
  ]

  const storedTheme = () => {
    if (!browser) return undefined
    const storedTheme = localStorage.getItem(THEME)
    if (storedTheme && ['light', 'dark'].includes(storedTheme))
      return storedTheme as Theme
  }

  const persistTheme = (theme: Theme) => {
    if (!browser) return
    if (theme === 'system') {
      localStorage.removeItem(THEME)
    } else {
      localStorage.setItem(THEME, theme)
    }
  }

  const themeToggle = (theme: Theme) => {
    if (!browser) return

    const applyTheme = () => {
      document.documentElement.classList.toggle(
        'scheme-light',
        theme === 'light',
      )
      document.documentElement.classList.toggle('scheme-dark', theme === 'dark')
      document.documentElement.classList.toggle(
        'scheme-light-dark',
        theme === 'system',
      )
    }
    if (document.startViewTransition) {
      document.startViewTransition(applyTheme)
    } else {
      requestAnimationFrame(applyTheme)
    }
  }
</script>

<script lang="ts">
  import { browser } from '$app/environment'
  import Toggle from '$lib/components/Toggle/Toggle.svelte'
  import type {
    Option,
    Options,
    Props as ToggleProps,
  } from '$lib/components/Toggle/types.svelte.ts'
  import { onMount } from 'svelte'
  import { fade } from 'svelte/transition'
  import System from '~icons/iconoir/apple-imac2021'
  import Dark from '~icons/iconoir/half-moon'
  import Light from '~icons/iconoir/sun-light'

  type Props = Pick<ToggleProps, 'class' | 'style'>

  let theme: Option<Theme> | undefined = $state()
  let props: Props = $props()

  const handleThemeChange = (option: Option<Theme>) => {
    const { value: theme } = option
    if (!browser) return
    persistTheme(theme)
    themeToggle(theme)
  }
  onMount(() => {
    const persistedTheme = storedTheme()
    theme =
      themeOptions.find(({ value }) => value === persistedTheme) ??
      themeOptions[1]
  })
</script>

<!-- We need to duplicate this code in the head to ensure the theme is applied before the body is rendered -->
<!-- and prevent FOUC -->
<svelte:head>
  <script>
    const theme = localStorage.getItem('theme')
    document.documentElement.classList.toggle('scheme-light', theme === 'light')
    document.documentElement.classList.toggle('scheme-dark', theme === 'dark')
    document.documentElement.classList.toggle('scheme-light-dark', !theme)
  </script>
</svelte:head>

{#if theme}
  <Toggle
    transition={fade}
    name="themeSwitch"
    options={themeOptions}
    bind:value={theme}
    onChange={handleThemeChange}
    {...props}
  ></Toggle>
{/if}
