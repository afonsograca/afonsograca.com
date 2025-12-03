<script lang="ts">
  import { backInOut, } from 'svelte/easing'
  import type { SvelteHTMLElements, } from 'svelte/elements'
  import { Tween, } from 'svelte/motion'

  type PathProps = SvelteHTMLElements['path']

  interface Props extends Pick<SvelteHTMLElements['svg'], 'class' | 'style'> {
    open: boolean
  }

  const pathProps: PathProps = {
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.5',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  }
  const tweenOptions = {
    duration: 600,
    easing: backInOut,
  }
  const topCoordinates = (open: boolean,) => (
    open ? { x1: 5, y1: 5, x2: 19, y2: 19, } : { x1: 3, y1: 5, x2: 21, y2: 5, }
  )
  const middleCoordinates = (open: boolean,) => (
    open ? { x1: 12, y1: 12, x2: 12, y2: 12, opacity: 0, } : { x1: 3, y1: 12, x2: 21, y2: 12, opacity: 1, }
  )
  const bottomCoordinates = (open: boolean,) => (
    open ? { x1: 5, y1: 19, x2: 19, y2: 5, } : { x1: 3, y1: 19, x2: 21, y2: 19, }
  )
  let { open = $bindable(false,), ...props }: Props = $props()

  let top = Tween.of(() => (topCoordinates(open,)), tweenOptions,)
  let middle = Tween.of(() => (middleCoordinates(open,)), tweenOptions,)
  let bottom = Tween.of(() => (bottomCoordinates(open,)), tweenOptions,)

  $effect(() => {
    void top.set(topCoordinates(open,),)
    void middle.set(middleCoordinates(open,),)
    void bottom.set(bottomCoordinates(open,),)
  },)
</script>

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...props}>
  <path
    {...pathProps}
    d="M{top.current.x1} {top.current.y1}L{top.current.x2} {top.current.y2}"
  />
  <path
    {...pathProps}
    d="M{middle.current.x1} {middle.current.y1}L{middle.current.x2} {middle.current.y2}"
    opacity={middle.current.opacity}
  />
  <path
    {...pathProps}
    d="M{bottom.current.x1} {bottom.current.y1}L{bottom.current.x2} {bottom.current.y2}"
  />
</svg>
