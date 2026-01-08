<script module lang="ts">
  const THEME = 'theme'
  const themeOptions: Options<string> = [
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

  const themeToggle = (theme?: 'dark' | 'light',) => {
    if (!browser) return

    document.documentElement.classList.remove('scheme-light', 'scheme-dark', 'scheme-light-dark',)

    requestAnimationFrame(() => {
      if (theme === 'light') {
        document.documentElement.classList.add('scheme-light',)
      } else if (theme === 'dark') {
        document.documentElement.classList.add('scheme-dark',)
      } else {
        document.documentElement.classList.add('scheme-light-dark',)
      }
    },)
  }
</script>
<script lang="ts">
  import { browser, } from '$app/environment'
  import type { Option, Options, Props as ToggleProps, } from '$lib/components/Toggle/Toggle.svelte'
  import Toggle from '$lib/components/Toggle/Toggle.svelte'
  import { untrack, } from 'svelte'
  import System from '~icons/iconoir/apple-imac2021'
  import Dark from '~icons/iconoir/half-moon'
  import Light from '~icons/iconoir/sun-light'
  import './layout.css'

  type Props = Pick<ToggleProps, 'class' | 'style'>

  let theme: Option<string> | undefined = $state(
    (() => {
      if (!browser) return undefined
      const storedTheme = localStorage.getItem(THEME,)
      return themeOptions.find(({ value, },) => value.toString() === storedTheme) ?? themeOptions[1]
    })(),
  )
  let previousTheme: string | boolean | undefined = $state(theme?.value,)

  $effect.pre(() => {
    if (!browser || previousTheme === theme?.value) return

    untrack(() => {
      previousTheme = theme?.value
    },)

    if (theme && theme.value !== 'system') {
      const value = theme.value.toString()
      localStorage.setItem(THEME, value,)
      themeToggle(value as 'dark' | 'light',)
    } else {
      localStorage.removeItem(THEME,)
      themeToggle()
    }
  },)
  let props: Props = $props()
</script>

<!-- We need to duplicate this code in the head to ensure the theme is applied before the body is rendered -->
<!-- and prevent FOUC -->
<svelte:head>
  <script>
    const theme = localStorage.getItem('theme',)
  document.documentElement.classList.toggle(
    'scheme-light',
    localStorage.theme === 'light',
  )
  document.documentElement.classList.toggle(
    'scheme-dark',
    localStorage.theme === 'dark',
  )
  document.documentElement.classList.toggle(
    'scheme-light-dark',
    !theme,
  )
  </script>
</svelte:head>

<Toggle name="themeSwitch" options={themeOptions} bind:value={theme} {...props}></Toggle>
