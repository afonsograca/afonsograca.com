<script module lang="ts">
  const cardStyle = cva(
    {
      base: [
        'relative overflow-hidden rounded-xl p-px',
        `before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-xl before:mix-blend-luminosity before:shadow-chamfered-light dark:before:shadow-chamfered-dark before:content-['']`,
      ],
      variants: {
        theme: {
          unset: 'shadow-lip dark:shadow-lip-dark bg-surface',
          light: 'bg-surface-light shadow-lip',
          dark: 'bg-surface-dark shadow-lip-dark',
        },
      },
      defaultVariants: {
        theme: 'unset',
      },
    },
  )
  type Style = VariantProps<typeof cardStyle>
</script>

<script lang="ts">
  import { cva, cx, type VariantProps, } from '$lib/styles/cva'

  import type { Snippet, } from 'svelte'
  import type { HTMLAttributes, } from 'svelte/elements'

  interface Props extends Style, HTMLAttributes<HTMLElement> {
    children?: Snippet
  }

  let { theme = undefined, role = undefined, ...props }: Props = $props()
</script>

<div {role} class={cx(cardStyle({ theme, class: props.class, },),)}>
  {@render     props.children?.()}
</div>
