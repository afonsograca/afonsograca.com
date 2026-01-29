import { prerender, query, } from '$app/server'
import { projects as projectsCopy, } from '$lib/copy/projects.ts'
import { project as projectRemote, } from '$lib/remote/project.ts'
import { NonEmptyString, } from '$lib/utils/arktype.ts'
import { error, } from '@sveltejs/kit'

export const projects = prerender(() => {
  return Object.values(projectsCopy,).toSorted((a, b,) => b.date.getTime() - a.date.getTime())
},)

export const project = query(NonEmptyString, (slug: string,) => {
  const projectCopy = projectRemote(slug,)
  if (!projectCopy) {
    error(404, `Project ${slug} not found`,)
  }
  return projectCopy
},)
