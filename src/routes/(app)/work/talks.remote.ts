import { prerender, } from '$app/server'
import { pastTalks as pastTalksCopy, upcomingTalks as upcomingTalksCopy, } from '$lib/copy/talks.ts'

export const upcomingTalks = prerender(() => {
  return upcomingTalksCopy.toSorted((a, b,) => a.date.getTime() - b.date.getTime())
},)

export const pastTalks = prerender(() => {
  return pastTalksCopy.toSorted((a, b,) => b.date.getTime() - a.date.getTime())
},)
