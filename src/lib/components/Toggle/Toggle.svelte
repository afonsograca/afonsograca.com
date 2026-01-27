<script module lang="ts">
  type Value = string | boolean
  export interface Option<T extends Value = boolean> {
    value: T
    Icon?: Icon
    accentColor?: string
  }
  export type Options<T extends Value = boolean> = [
    Option<T>,
    Option<T>,
    ...Option<T>[],
  ]

  export interface Props<T extends Value = boolean>
    extends Pick<SvelteHTMLElements['div'], 'class' | 'style'> {
    options?: Options<T>
    name?: string
    value?: Option<T>
    onChange?: (value: Option<T>) => void
  }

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
  import type { Icon } from '$lib/utils/types'
  import type { SvelteHTMLElements } from 'svelte/elements'

  let {
    options: argOptions = defaultOptions as Options<T>,
    name = crypto.randomUUID(),
    value = $bindable(),
    style,
    ...props
  }: Props<T> = $props()
  let options = $derived(
    argOptions.length > 1 ? argOptions : (defaultOptions as Options<T>),
  )
  let toggleTranslate = $derived.by(() => {
    const selectedIndex =
      value ?
        options.findIndex(
          (opt) => opt.value.toString() === value?.value.toString(),
        )
      : 0
    return selectedIndex * 3.25 + selectedIndex * 0.125
  })
</script>

<div
  {style}
  class={[
    'relative rounded-full border border-border overflow-hidden bg-border inline-flex flex-row gap-0.5',
    "before:content-[''] before:absolute before:pointer-events-none before:inset-0 before:rounded-full before:shadow-concave-light dark:before:shadow-concave-dark before:mix-blend-luminosity before:z-10",
    props.class,
  ]}
>
  <div
    class={[
      'absolute h-7 w-13 z-20 rounded-full bg-surface pointer-events-none text-foreground-primary shadow-lip dark:shadow-lip-dark',
      "before:content-[''] before:absolute before:pointer-events-none before:inset-0 before:rounded-full before:shadow-chamfered-light dark:before:shadow-chamfered-dark before:mix-blend-luminosity",
      'transition-all! translate-x-(--toggle-translate) duration-300 ease-in-out',
    ]}
    style="--toggle-translate: {toggleTranslate}rem"
  ></div>
  {#each options as { Icon, value: optionValue }, index (optionValue)}
    {@const isChecked =
      value ? value.value.toString() === optionValue.toString() : false}
    <label
      for={optionValue.toString()}
      class="relative hover:bg-surface/50 has-checked:hover:bg-transparent cursor-pointer rounded-full h-7 w-13"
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
