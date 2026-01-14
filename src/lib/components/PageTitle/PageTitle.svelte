<script module lang="ts">
  import type { Component, Snippet, } from 'svelte'
  import TalksIcon from '~icons/iconoir/megaphone'
  import ContactIcon from '~icons/iconoir/message'
  import WorkIcon from '~icons/iconoir/suitcase'
  import AboutIcon from '~icons/iconoir/user'

  type Route = 'work' | 'about' | 'contact' | 'talks'
  export const routeIcons: Record<Route, Component> = {
    work: WorkIcon,
    about: AboutIcon,
    contact: ContactIcon,
    talks: TalksIcon,
  }

  type SVGComponent = Component<SvelteHTMLElements['svg']>
  type Breadcrumb = {
    icon: Route | SVGComponent,
    label?: string,
    onClick: () => void,
    tooltip?: string,
  }
</script>

<script lang="ts">
  import Button from '$lib/components/Button/Button.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { cx, } from '$lib/styles/cva'
  import type { HTMLAttributes, SvelteHTMLElements, } from 'svelte/elements'
  import BreadcrumbIcon from '~icons/iconoir/nav-arrow-left'

  interface BaseProps extends Pick<HTMLAttributes<HTMLDivElement>, 'class'> {
    title: string
    rightAccessory?: Snippet
  }
  type Type =
    | {
      breadcrumbs: Breadcrumb[],
      icon?: never,
    }
    | {
      breadcrumbs?: never,
      icon: Route | SVGComponent,
    }

  type Props = BaseProps & Type

  const { title, icon, breadcrumbs, ...props }: Props = $props()

  const Icon = (input: Route | SVGComponent,): SVGComponent => {
    return typeof input === 'string' ? routeIcons[input] : input
  }
</script>

<div class={cx('flex flex-col gap-2', props.class,)}>
  {#if     breadcrumbs}
    <div class="flex flex-row items-center">
      {#each       breadcrumbs as breadcrumb, index (      index)}
        {@const       Element = Icon(breadcrumb.icon,)}
        <Button
          variant="tertiary"
          display="contents"
          class="pl-0"
          tooltip={breadcrumb.tooltip}
          onclick={breadcrumb.onClick}
        >
          <div class="flex flex-row items-center">
            <BreadcrumbIcon class={index === 0 ? 'size-8' : 'size-5'} />
            <Element class={[breadcrumb.label ? 'mr-2' : '', index !== 0 ? 'ml-1 size-3' : 'size-5',]} />
            {#if           breadcrumb.label}
              {breadcrumb.label}
            {/if}
          </div>
        </Button>
      {/each}
    </div>
  {/if}
  <div class="flex flex-row items-center gap-2">
    {#if       icon}
      {@const       Element = Icon(icon,)}
      <Element class="mx-1 mb-1 size-5" />
    {/if}
    <Text type="largeTitle">
      {title}
    </Text>
    {@render       props.rightAccessory?.()}
  </div>
</div>
