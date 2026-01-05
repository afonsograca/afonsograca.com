<script lang="ts">
  import { cx, } from '$lib/styles/cva'
  import type { Snippet, } from 'svelte'
  import type { HTMLAttributes, } from 'svelte/elements'

  interface Props extends HTMLAttributes<HTMLDivElement> {
    children?: Snippet
  }

  let { children, class: className, ...props }: Props = $props()
</script>

<div {...props} class={cx('relative isolate overflow-hidden', className,)}>
  <div class="absolute inset-0 rounded-inherit backdrop-blur-[3px] -z-3 filter-[url(#glass-distortion)]"></div>
  <div class="absolute inset-0 rounded-inherit -z-2 bg-surface/25"></div>
  <div
    class="absolute inset-0 rounded-inherit -z-1"
    style:box-shadow="inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5),inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5)"
  >
  </div>
  <svg style="display: none">
    <filter
      id="glass-distortion"
      x="0%"
      y="0%"
      width="100%"
      height="100%"
      filterUnits="objectBoundingBox"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.01 0.01"
        numOctaves="1"
        seed="5"
        result="turbulence"
      />
      <!-- Seeds: 14, 17,  -->

      <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
        <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
        <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
      </feComponentTransfer>

      <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />

      <feSpecularLighting
        in="softMap"
        surfaceScale="5"
        specularConstant="1"
        specularExponent="100"
        lighting-color="white"
        result="specLight"
      >
        <fePointLight x="-200" y="-200" z="300" />
      </feSpecularLighting>

      <feComposite
        in="specLight"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="1"
        k4="0"
        result="litImage"
      />

      <feDisplacementMap
        in="SourceGraphic"
        in2="softMap"
        scale="150"
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  </svg>
  {@render     children?.()}
</div>
