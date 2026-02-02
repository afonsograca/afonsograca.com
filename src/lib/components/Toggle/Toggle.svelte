<script module lang="ts">
  const defaultOptions: Options = [
    {
      value: false,
    },
    {
      value: true,
      accentColor: 'bg-green',
    },
  ]
</script>

<script lang="ts" generics="T extends (string | boolean) = boolean">
  import { onMount } from 'svelte'

  import type { Options, Props } from './types.svelte.ts'

  let {
    options: argOptions = defaultOptions as Options<T>,
    name = crypto.randomUUID(),
    value = $bindable(),
    style,
    transition = () => ({}),
    ...props
  }: Props<T> = $props()
  let shouldAnimate = $state(false)
  let options = $derived(
    argOptions.length > 1 ? argOptions : (defaultOptions as Options<T>)
  )
  onMount(() => {
    requestAnimationFrame(() => {
      shouldAnimate = true
    })
  })
</script>

<div
  transition:transition
  {style}
  class={[
    'relative rounded-full border border-border overflow-hidden bg-border inline-flex flex-row gap-0.5',
    `before:content-[''] before:absolute before:pointer-events-none before:inset-0 before:rounded-full before:shadow-concave-light dark:before:shadow-concave-dark before:mix-blend-luminosity before:z-10`,
    props.class,
  ]}
>
  <div
    class={[
      'absolute bg-surface/80 dark:bg-surface/50 rounded-full mix-blend-luminosity',
      'sm:[position-anchor:--toggle-hover]',
      'w-[calc(anchor-size(--toggle-hover)-0.125rem)] h-[anchor-size(--toggle-hover)] left-[anchor(--toggle-hover_left)] top-[anchor(--toggle-hover_top)]',
      shouldAnimate ? 'transition-all! duration-300! ease-in-out!' : '',
    ]}
  ></div>

  <div
    class={[
      'absolute z-20 rounded-full bg-surface pointer-events-none text-foreground-primary shadow-lip dark:shadow-lip-dark',
      "before:content-[''] before:absolute before:pointer-events-none before:inset-0 before:rounded-full before:shadow-chamfered-light dark:before:shadow-chamfered-dark before:mix-blend-luminosity",
      'sm:[position-anchor:--toggle-checked]',
      'w-[anchor-size(--toggle-checked)] h-[anchor-size(--toggle-checked)] left-[anchor(--toggle-checked_left)] top-[anchor(--toggle-checked_top)]',
      shouldAnimate ? 'transition-all! duration-300 ease-in-out' : '',
    ]}
  ></div>
  {#each options as { Icon, value: optionValue }, index (optionValue)}
    {@const isChecked =
      value ? value.value.toString() === optionValue.toString() : false}
    <label
      for={optionValue.toString()}
      class={[
        'peer relative cursor-pointer rounded-full h-7 w-13',
        `before:content-[''] before:absolute`,

        'has-checked:not-hover:[anchor-name:--toggle-checked]',
        'has-checked:hover:before:[anchor-name:--toggle-checked,--toggle-hover] has-checked:hover:before:-inset-1',

        'not-peer-hover:has-checked:before:[anchor-name:--toggle-hover] has-checked:not-hover:before:inset-0',
        'hover:before:[anchor-name:--toggle-hover] before:inset-y-0 before:left-0 before:-right-0.5',
      ]}
    >
      {#if Icon}
        <Icon
          class="absolute z-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-4 text-foreground-primary"
        />
      {/if}
      <input
        class="appearance-none"
        type="radio"
        {name}
        id={optionValue.toString()}
        value={optionValue}
        onclick={() => {
          if (value?.value === optionValue) return
          value = options[index]
          props.onChange?.(value)
        }}
        checked={isChecked}
      />
    </label>
  {/each}
</div>
