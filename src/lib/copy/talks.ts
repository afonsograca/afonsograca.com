interface Talk {
  title: string
  date: Date
  organizer: string
  location: string
  url?: string
}

export interface PastTalk extends Talk {
  description: string
  slidesUrl: string
  videoUrl?: string
  asset: string
  tags: string[]
}
export const upcomingTalks: Talk[] = []
export const pastTalks: PastTalk[] = [
  {
    title: 'FRP my Swift',
    date: new Date('2016-10-07',),
    organizer: 'Pixels Camp',
    url: 'https://pixels.camp/',
    location: 'Lisbon, Portugal',
    slidesUrl: 'https://speakerdeck.com/player/1a4eb8e047dd48f382c6d96d894f837a',
    description:
      'In this talk, my goal is to present my process of learning what FRP was, what was the thought process behind it and how using it made my Swift project more concise and easier to understand.',
    videoUrl: 'https://www.youtube.com/watch?v=ysRAws4s6uE&t=1s',
    asset: '/images/talks/frp.jpg',
    tags: ['iOS', 'Swift', 'RxSwift',],
  },
  {
    title: 'Swift, do you even Flux?',
    date: new Date('2027-09-28',),
    organizer: 'Pixels Camp',
    url: 'https://pixels.camp/',
    location: 'Lisbon, Portugal',
    slidesUrl: 'https://speakerdeck.com/player/e5866eb2473240b4ab50efe1710b974a',
    description:
      'An intro to the unidirectional data flow pattern, covering the basics of how to use Flux and Redux in iOS and sharing my experience in applying it to existing code, its benefits and pitfalls.',
    asset: '/images/talks/flux.jpg',
    tags: ['iOS', 'Swift', 'Flux', 'Redux',],
  },
]
