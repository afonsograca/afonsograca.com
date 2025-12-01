import { cva, type VariantProps, } from '$lib/styles/cva'

export const Typography = cva({
  variants: {
    type: {
      hero: 'font-josefin text-5xl font-medium sm:text-8xl tracking-tighter',
      largeTitle: '',
      title1: 'font-josefin text-[20px] font-semibold',
      title2: '',
      headline: 'font-josefin text-[14px] font-semibold',
      subhead: 'font-satoshi text-base font-normal',
      copy: ['font-satoshi', 'font-normal', 'text-sm', 'sm:text-base',],
      footnote: ['font-satoshi', 'font-normal', 'text-sm',],
      callout: ['font-satoshi', 'font-medium', 'text-sm', 'sm:text-base',],
      button: '',
      largeButton: 'font-satoshi text-[13px] font-medium',
      body: 'font-satoshi text-[13px] font-normal',
      caption1: '',
      caption2: 'font-satoshi text-[11px] font-normal',
      navigation: 'font-josefin text-[20px] font-semibold leading-none translate-y-0.5',
    },
    color: {
      primary: 'text-foreground-primary',
      secondary: 'text-foreground-secondary',
      unstyled: 'text-current',
      danger: 'text-red',
      success: 'text-green',
      tertiary: 'text-foreground-tertiary',
    },
  },
  compoundVariants: [
    {
      type: 'largeTitle',
      class: 'font-geist text-2xl font-medium sm:text-3xl',
    },
    {
      context: 'marketing',
      type: 'button',
      class: 'font-satoshi text-sm font-medium sm:text-base',
    },
    {
      context: 'app',
      type: 'largeTitle',
      class: 'font-geist text-[30px] font-normal tracking-[-0.01rem]',
    },
    {
      context: 'app',
      type: 'title2',
      class: 'font-geist text-[14px] font-semibold',
    },
    {
      context: 'app',
      type: 'caption1',
      class: 'font-satoshi text-[12px] font-normal',
    },
    {
      context: 'app',
      type: 'headline',
      class: 'font-geist text-[14px] font-semibold',
    },
    {
      context: 'app',
      type: 'subhead',
      class: 'font-satoshi text-[13px] font-semibold',
    },
    {
      context: 'app',
      type: 'button',
      class: 'font-satoshi text-[12px] font-medium',
    },
  ],
},)

export type TypographyProps = VariantProps<typeof Typography>
