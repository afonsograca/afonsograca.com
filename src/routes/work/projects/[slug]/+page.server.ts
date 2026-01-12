import { project as projectRemote, } from '$lib/remote/project.ts'
import { error, } from '@sveltejs/kit'
import type { PageServerLoad, } from './$types'

export const load: PageServerLoad = ({ params, },) => {
  const projectCopy = projectRemote(params.slug,)
  if (!projectCopy) {
    error(404, `Project ${params.slug} not found`,)
  }
}
