import { cva, type VariantProps, } from '$lib/styles/cva.ts'

export const Typography = cva({
  variants: {
    type: {
      hero: 'font-josefin text-[48px] font-medium sm:text-[72px] lg:text-[96px] tracking-tighter leading-none',
      largeTitle: 'font-josefin text-[30px] sm:text-[38px] font-normal tracking-[-0.01rem] leading-tight',
      title1: 'font-josefin text-[20px] sm:text-[24px] font-semibold leading-tight',
      title2: 'font-josefin text-[18px] sm:text-[20px] font-semibold leading-snug',
      title3: 'font-josefin text-[16px] font-semibold leading-snug',
      headline: 'font-josefin text-[14px] font-bold uppercase tracking-widest leading-tight',

      lead: 'font-satoshi text-[20px] font-normal leading-relaxed',
      bodyLarge: 'font-satoshi text-[18px] font-normal leading-relaxed',
      body: 'font-satoshi text-[16px] font-normal leading-relaxed',
      bodySmall: 'font-satoshi text-[14px] font-normal leading-relaxed',
      subhead: 'font-satoshi text-[16px] font-medium leading-snug',
      callout: 'font-satoshi text-[16px] font-semibold leading-snug',

      footnote: 'font-satoshi text-[14px] sm:text-[16px] font-normal leading-normal',
      caption: 'font-satoshi text-[13px] sm:text-[12px] font-normal leading-normal',
      captionEmphasis: 'font-satoshi text-[13px] sm:text-[12px] font-medium leading-normal',
      legal: 'font-satoshi text-[11px] font-normal leading-tight',

      button: 'font-satoshi text-[12px] font-medium leading-none',
      buttonLarge: 'font-satoshi text-[13px] font-medium leading-none',
      navigation: 'font-josefin text-[36px] sm:text-[20px] font-semibold leading-none translate-y-0.5',
      label: 'font-satoshi text-[13px] font-semibold leading-tight',

      code: 'font-commit-mono text-[0.9em] font-normal bg-border rounded p-1',
      codeBlock: 'font-commit-mono text-[14px] font-normal leading-[1.7]',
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
},)

export type TypographyProps = VariantProps<typeof Typography>
