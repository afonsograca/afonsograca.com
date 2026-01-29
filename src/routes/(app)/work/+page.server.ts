import type { PageServerLoad, } from './$types'
import { projects, } from './projects.remote.ts'
import { pastTalks, upcomingTalks, } from './talks.remote.ts'

export const load: PageServerLoad = async () => {
  return {
    projects: await projects(),
    upcomingTalks: await upcomingTalks(),
    pastTalks: await pastTalks(),
  }
}
