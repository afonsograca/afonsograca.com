import { cva, type VariantProps, } from '$lib/styles/cva'

export const Typography = cva({
  variants: {
    type: {
      hero: 'font-josefin text-7xl font-medium sm:text-8xl',
      largeTitle: '',
      title1: 'font-geist text-[20px] font-semibold',
      title2: '',
      headline: '',
      subhead: '',
      copy: ['font-satoshi', 'font-normal', 'text-sm', 'sm:text-base',],
      footnote: ['font-satoshi', 'font-normal', 'text-sm',],
      callout: ['font-satoshi', 'font-medium', 'text-sm', 'sm:text-base',],
      button: '',
      largeButton: 'font-satoshi text-[13px] font-medium',
      body: 'font-satoshi text-[13px] font-normal',
      caption1: '',
      caption2: 'font-satoshi text-[11px] font-normal',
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
      type: 'subhead',
      class: 'font-satoshi text-base font-normal',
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
