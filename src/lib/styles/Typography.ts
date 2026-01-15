import { cva, type VariantProps, } from '$lib/styles/cva.ts'

export const Typography = cva({
  variants: {
    type: {
      hero: [
        'font-josefin text-[48px] font-medium sm:text-[72px] lg:text-[96px] tracking-tighter leading-none',
        'print:text-[36pt] print:leading-tight',
      ],
      largeTitle: [
        'font-josefin text-[30px] sm:text-[38px] font-normal tracking-[-0.15rem] leading-tight',
        'print:text-[24pt] print:tracking-tighter',
      ],
      title1: [
        'font-josefin text-[20px] sm:text-[24px] font-semibold leading-tight',
        'print:text-[18pt]',
      ],
      title2: [
        'font-josefin text-[18px] sm:text-[20px] font-semibold leading-snug',
        'print:text-[16pt]',
      ],
      title3: [
        'font-josefin text-[16px] font-semibold leading-snug',
        'print:text-[14pt]',
      ],
      headline: [
        'font-josefin text-[14px] font-bold uppercase tracking-widest leading-tight',
        'print:text-[12pt]',
      ],

      lead: [
        'font-satoshi text-[20px] font-normal leading-relaxed',
        'print:text-[14pt] print:leading-normal',
      ],
      bodyLarge: [
        'font-satoshi text-[18px] font-normal leading-relaxed',
        'print:text-[13pt] print:leading-normal',
      ],
      body: [
        'font-satoshi text-[16px] font-normal leading-relaxed',
        'print:text-[11pt] print:leading-normal',
      ],
      bodySmall: [
        'font-satoshi text-[14px] font-normal leading-relaxed',
        'print:text-[10pt] print:leading-normal',
      ],
      subhead: [
        'font-satoshi text-[16px] font-medium leading-snug',
        'print:text-[11pt]',
      ],
      callout: [
        'font-satoshi text-[16px] font-semibold leading-snug',
        'print:text-[11pt]',
      ],

      footnote: [
        'font-satoshi text-[14px] sm:text-[16px] font-normal leading-normal',
        'print:text-[10pt] print:leading-tight',
      ],
      caption: [
        'font-satoshi text-[13px] sm:text-[12px] font-normal leading-normal',
        'print:text-[9pt] print:leading-tight',
      ],
      captionEmphasis: [
        'font-satoshi text-[13px] sm:text-[12px] font-medium leading-normal',
        'print:text-[9pt] print:leading-tight',
      ],
      legal: [
        'font-satoshi text-[11px] font-normal leading-tight',
        'print:text-[8pt]',
      ],

      button: [
        'font-satoshi text-[12px] font-medium leading-none',
        'print:text-[10pt] print:leading-tight',
      ],
      buttonLarge: [
        'font-satoshi text-[13px] font-medium leading-none',
        'print:text-[11pt] print:leading-tight',
      ],
      navigation: [
        'font-josefin text-[36px] sm:text-[20px] font-semibold leading-none translate-y-0.5',
        'print:text-[14pt] print:leading-tight',
      ],
      label: [
        'font-satoshi text-[13px] font-semibold leading-tight',
        'print:text-[10pt] print:',
      ],

      code: [
        'font-commit-mono text-[0.9em] font-normal bg-border rounded p-1',
        'print:text-[10pt]',
      ],
      codeBlock: [
        'font-commit-mono text-[14px] font-normal leading-[1.7]',
        'print:text-[10pt] print:leading-normal',
      ],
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
