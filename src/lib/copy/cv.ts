import type { CV, } from '$lib/schemas/cv.ts'

export const copy: CV = {
  name: 'Afonso Graça',
  tagline: 'Senior Product Engineer · iOS / Web · Founder',
  photo: '/images/cv/photo.jpg',
  profile:
    `I'm a software developer with over 10 years of experience building software for humans. I've spent most of my career working on mobile products, in companies both small and large, sweating the details that delight users. Outside of work, I'm a music fiend constantly chasing concerts, stay in shape through skateboarding and bouldering, and am more often than not elbow-deep in an espresso machine, trying to mod it.`,
  dateOfBirth: new Date('1989-06-19',),
  origin: 'Aveiro, Portugal',
  currentLocation: 'San Francisco',
  email: 'afonso.graca@me.com',
  phone: '+351 963 292 630',
  website: 'afonsograca.com',
  linkedin: 'linkedin.com/in/afonsograca/',
  github: 'github.com/afonsograca/',
  education: [
    {
      degree: 'MSc in Informatics and Computer Engineering',
      institution: 'University of Porto',
      location: 'Porto, Portugal',
      from: new Date('2007-09-01',),
      to: new Date('2012-07-01',),
      grade: '16.25 out of 20.00',
      tint: '#8C2D19',
    },
    {
      degree: 'MSc in Software Engineering',
      institution: 'Budapest University of Technology and Economics',
      location: 'Budapest, Hungary',
      from: new Date('2011-09-01',),
      to: new Date('2012-06-01',),
      grade: '5 out of 5',
      tint: '#201161',
    },
  ],
  employmentHistory: [
    {
      company: 'OnePlusOne',
      position: 'Co-founder',
      location: 'Remote / San Francisco, USA',
      from: new Date('2024-07-01',),
      tint: '#ff5c00',
      about: [
        'AI recruiting startup helping traditional industries find talent faster',
        'Built voice agents that conduct structured interviews, score candidates, and deliver ranked shortlists',
        'Built interview recording and analysis system with AI-assisted insights',
        'Led frontend development (SvelteKit) and AI integration (OpenAI, Vapi)',
      ],
    },
    {
      company: 'Shopify',
      position: 'Senior Software Engineer',
      location: 'Remote / Toronto, Canada',
      from: new Date('2020-06-01',),
      to: new Date('2024-07-01',),
      tint: '#95C049',
      about: [
        'Led Shop Pay instalment payments integration in POS',
        'Part of multi-year effort migrating POS from iOS to React Native',
        'Built swipe-based PIN entry for visually impaired users with CNIB (patented)',
      ],
    },
    {
      company: 'Airtasker',
      position: 'Senior iOS Engineer',
      location: 'Sydney, Australia',
      from: new Date('2018-04-01',),
      to: new Date('2020-03-01',),
      tint: '#0A65FC',
      about: [
        'Built Instant Booking and Subscriptions features',
        'Introduced Backend-for-Frontend approach',
        'Co-created mobile design system for iOS with design team',
        'Launched Airtasker in London (first market outside Australia)',
      ],
    },
    {
      company: 'Unbabel',
      position: 'Software Engineer',
      location: 'Lisbon, Portugal',
      from: new Date('2015-04-01',),
      to: new Date('2017-09-01',),
      tint: '#3843d0',
      about: [
        'Rebuilt iOS app entirely in Swift and RxSwift',
        'Built web interfaces for translators',
      ],
    },
    {
      company: 'Deloitte',
      position: 'FSI IT Consultant',
      location: 'Luanda, Angola / Lisbon, Portugal',
      from: new Date('2013-01-01',),
      to: new Date('2015-03-01',),
      tint: '#86BC25',
    },
  ],
  openSourceContributions: [
    {
      project: 'React Native QR Code Composer',
      role: 'Author',
      description: 'Styled, customizable QR code generator for React Native.',
      githubUrl: 'https://github.com/afonsograca/react-native-qrcode-composer',
    },
    {
      project: 'Moya',
      role: 'Contributor',
      description: 'Network abstraction layer written in Swift.',
      githubUrl: 'https://github.com/Moya/Moya',
    },
  ],
  talks: [
    {
      title: 'Swift, do you even Flux?',
      date: new Date('2017-09-01',),
      organizer: 'Pixels Camp',
      description:
        'Intro to the unidirectional data flow pattern, covering the basics of how to use Flux and Redux in iOS and sharing my experience in applying it to existing code, its benefits and pitfalls.',
      url: 'https://speakerdeck.com/player/e5866eb2473240b4ab50efe1710b974a',
    },
    {
      title: 'FRP my Swift',
      date: new Date('2016-10-07',),
      organizer: 'Pixels Camp',
      description:
        'My experience learning what FRP was, what was the thought process behind it and how using it made my Swift project more concise and easier to understand.',
      url: 'https://www.youtube.com/watch?v=ysRAws4s6uE&t=1s',
    },
  ],
}
