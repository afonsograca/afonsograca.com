<script lang="ts">
  import { Typography, type TypographyProps, } from '$lib/styles/Typography'
  import type { Snippet, } from 'svelte'
  import type { HTMLAttributes, } from 'svelte/elements'

  interface Props extends Pick<HTMLAttributes<HTMLElement>, 'class' | 'style'>, TypographyProps {
    inline?: boolean
    children?: Snippet
  }

  let { type, color = 'primary', inline = false, ...props }: Props = $props()

  const htmlElement = () => {
    if (inline) return 'span'
    if (type && ['hero', 'largeTitle',].includes(type,)) return 'h1'
    if (type === 'title1') return 'h2'
    if (type === 'title2') return 'h3'
    if (type === 'title3') return 'h4'
    if (type === 'headline') return 'h6'

    if (type && ['lead', 'bodyLarge', 'body', 'bodySmall',].includes(type,)) return 'p'
    if (type === 'subhead') return 'h5'
    if (type === 'callout') return 'p'

    if (type === 'footnote') return 'small'
    if (type && ['caption', 'captionEmphasis',].includes(type,)) return 'figcaption'
    if (type === 'legal') return 'small'

    if (type && ['button', 'buttonLarge', 'navigation',].includes(type,)) return 'span'
    if (type === 'label') return 'label'

    return 'p'
  }
</script>

<svelte:element
  this={htmlElement()}
  {...props}
  class={Typography({ type, color, class: props.class, },)}
>
  {@render     props.children?.()}
</svelte:element>
