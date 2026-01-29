import { asset, } from '$app/paths'
import { project as projectRemote, } from '$lib/remote/project.ts'
import { error, } from '@sveltejs/kit'
import type { PageServerLoad, } from './$types'

export const load: PageServerLoad = ({ params, },) => {
  const project = projectRemote(params.slug,)
  if (!project) {
    error(404, `Project ${params.slug} not found`,)
  }
  return {
    seo: {
      title: `${project.name} | Afonso Graça`,
      description: project.description,
      image: asset('/images/seo.png',),
      twitterCard: 'summary',
    },
    project,
  }
}
