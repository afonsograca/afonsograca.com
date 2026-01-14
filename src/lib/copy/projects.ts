import type { Project, } from '$lib/schemas/project.ts'

const projectSlugs = [
  'oneplusone',
  'react-native-qrcode-composer',
  'swipe-based-pin-entry',
  'instant-booking',
  'unbabel-swift',
] as const
export const projects: Record<typeof projectSlugs[number], Project> = {
  oneplusone: {
    name: 'OnePlusOne',
    slug: 'oneplusone',
    description:
      'AI that handles what recruiting agencies do manually. Screening, interviews, candidate evaluation. Built for traditional industries where speed and consistency matter.',
    date: new Date('2025-01-01',),
    githubUrl: 'https://github.com/OnePlusOneInc',
    url: 'https://joinoneplusone.com/',
    tags: ['Svelte', 'SvelteKit', 'Elixir', 'Phoenix', 'AI',],
    asset: '/images/projects/oneplusone.png',
  },
  'react-native-qrcode-composer': {
    name: 'React Native QR Code Composer',
    slug: 'react-native-qrcode-composer',
    description:
      'Styled, customizable QR codes for React Native. Built on top of react-native-qrcode-svg. Open source.',
    date: new Date('2024-01-01',),
    url: 'https://www.npmjs.com/package/react-native-qrcode-composer',
    githubUrl: 'https://github.com/afonsograca/react-native-qrcode-composer',
    tags: ['React Native', 'QR Code', 'TypeScript', 'OSS',],
    asset: '/images/projects/qrcode.png',
  },
  'swipe-based-pin-entry': {
    name: 'Swipe-based PIN entry',
    slug: 'swipe-based-pin-entry',
    description:
      'A way for visually impaired users to enter their PIN on touchscreen payment terminals. Developed with the Canadian National Institute for the Blind. Patented.',
    date: new Date('2021-01-01',),
    url: 'https://patents.justia.com/patent/11010044',
    tags: ['iOS', 'Swift', 'a11y',],
    asset: '/images/projects/pin.png',
  },
  'instant-booking': {
    name: 'Instant booking',
    slug: 'instant-booking',
    description:
      'A faster way to get tasks done. Posters describe what they need, the system sets a fair price, and qualified Taskers claim it instantly. Subscriptions let you book the same Tasker on a recurring schedule.',
    date: new Date('2019-01-01',),
    tags: ['iOS', 'Swift', 'Kotlin', 'Backend-for-Frontend',],
    asset: '/images/projects/instant-booking.png',
  },
  'unbabel-swift': {
    name: 'Unbabel Swift app',
    slug: 'unbabel-swift',
    description:
      'An iOS app where translators refine machine translations. Built to experiment with different interaction models that improve speed and quality.',
    date: new Date('2016-01-01',),
    tags: ['iOS', 'Swift', 'RxSwift',],
    asset: '/images/projects/unbabel.png',
  },
}
