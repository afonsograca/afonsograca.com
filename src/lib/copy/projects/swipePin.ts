import { projects, } from '$lib/copy/projects.ts'
import type { ProjectDetails, } from '$lib/schemas/project.ts'

export const copy: ProjectDetails = {
  ...projects['swipe-based-pin-entry'],
  role: 'Developer',
  for: 'Shopify',
  stack: ['UIKit', 'Swift',],
  content: `
# Swipe-based PIN entry

A way for visually impaired users to enter their PIN on touchscreen payment terminals. Developed with the Canadian National Institute for the Blind. Patented.
`,
}
